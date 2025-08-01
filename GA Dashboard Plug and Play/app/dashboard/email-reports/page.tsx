'use client'

import { useState, useEffect } from 'react'
import { useSession } from 'next-auth/react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { DateRangePicker } from '@/components/ui/DateRangePicker'
import { getRelativeDateRange } from '@/lib/utils'
import { Mail, Send, Settings, Calendar, Users, CheckCircle, AlertCircle } from 'lucide-react'

interface EmailConfig {
  configured: boolean
  fromEmail: string | null
  hasApiKey: boolean
}

export default function EmailReportsPage() {
  const { data: session } = useSession()
  const [recipients, setRecipients] = useState<string[]>([''])
  const [reportTypes, setReportTypes] = useState<string[]>(['overview'])
  const [dateRange, setDateRange] = useState(() => getRelativeDateRange(7))
  const [isLoading, setIsLoading] = useState(false)
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle')
  const [statusMessage, setStatusMessage] = useState('')
  const [emailConfig, setEmailConfig] = useState<EmailConfig | null>(null)

  useEffect(() => {
    checkEmailConfiguration()
  }, [])

  const checkEmailConfiguration = async () => {
    try {
      const response = await fetch('/api/email/schedule')
      const config = await response.json()
      setEmailConfig(config)
    } catch (error) {
      console.error('Failed to check email configuration:', error)
    }
  }

  const addRecipient = () => {
    setRecipients([...recipients, ''])
  }

  const removeRecipient = (index: number) => {
    if (recipients.length > 1) {
      setRecipients(recipients.filter((_, i) => i !== index))
    }
  }

  const updateRecipient = (index: number, email: string) => {
    const newRecipients = [...recipients]
    newRecipients[index] = email
    setRecipients(newRecipients)
  }

  const toggleReportType = (type: string) => {
    setReportTypes(prev => 
      prev.includes(type) 
        ? prev.filter(t => t !== type)
        : [...prev, type]
    )
  }

  const sendReport = async () => {
    if (!session?.accessToken) {
      setStatus('error')
      setStatusMessage('Please sign in to send reports')
      return
    }

    // Validate recipients
    const validRecipients = recipients.filter(email => 
      email.trim() && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())
    )

    if (validRecipients.length === 0) {
      setStatus('error')
      setStatusMessage('Please enter at least one valid email address')
      return
    }

    setIsLoading(true)
    setStatus('idle')

    try {
      const response = await fetch('/api/email/schedule', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          recipients: validRecipients,
          reportTypes,
          dateRange,
        }),
      })

      const result = await response.json()

      if (response.ok) {
        setStatus('success')
        setStatusMessage(`Report sent successfully to ${validRecipients.length} recipient(s)`)
      } else {
        setStatus('error')
        setStatusMessage(result.error || 'Failed to send report')
      }
    } catch (error) {
      setStatus('error')
      setStatusMessage('Network error. Please try again.')
    } finally {
      setIsLoading(false)
    }
  }

  const availableReportTypes = [
    { id: 'overview', label: 'Overview', description: 'Key metrics and trends' },
    { id: 'traffic-sources', label: 'Traffic Sources', description: 'Channel breakdown' },
    { id: 'top-pages', label: 'Top Pages', description: 'Best performing content' },
  ]

  if (!emailConfig) {
    return (
      <div className="space-y-6">
        <div className="flex items-center space-x-2">
          <Mail className="h-8 w-8 text-blue-600" />
          <h1 className="text-3xl font-bold text-gray-900">Email Reports</h1>
        </div>
        <Card>
          <CardContent className="p-6">
            <div className="animate-pulse space-y-4">
              <div className="h-4 bg-gray-200 rounded w-1/4"></div>
              <div className="h-4 bg-gray-200 rounded w-1/2"></div>
              <div className="h-4 bg-gray-200 rounded w-1/3"></div>
            </div>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <Mail className="h-8 w-8 text-blue-600" />
          <h1 className="text-3xl font-bold text-gray-900">Email Reports</h1>
        </div>
        <Button 
          onClick={sendReport} 
          disabled={isLoading || !emailConfig.configured}
          className="flex items-center space-x-2"
        >
          <Send className="h-4 w-4" />
          <span>{isLoading ? 'Sending...' : 'Send Report'}</span>
        </Button>
      </div>

      {/* Configuration Status */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Settings className="h-5 w-5" />
            <span>Email Configuration</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            <div className="flex items-center space-x-2">
              {emailConfig.hasApiKey ? (
                <CheckCircle className="h-5 w-5 text-green-500" />
              ) : (
                <AlertCircle className="h-5 w-5 text-red-500" />
              )}
              <span className={emailConfig.hasApiKey ? 'text-green-700' : 'text-red-700'}>
                SendGrid API Key: {emailConfig.hasApiKey ? 'Configured' : 'Missing'}
              </span>
            </div>
            <div className="flex items-center space-x-2">
              {emailConfig.fromEmail ? (
                <CheckCircle className="h-5 w-5 text-green-500" />
              ) : (
                <AlertCircle className="h-5 w-5 text-red-500" />
              )}
              <span className={emailConfig.fromEmail ? 'text-green-700' : 'text-red-700'}>
                From Email: {emailConfig.fromEmail || 'Not configured'}
              </span>
            </div>
            {!emailConfig.configured && (
              <div className="bg-yellow-50 border border-yellow-200 rounded-md p-4 mt-4">
                <p className="text-yellow-800 text-sm">
                  Email functionality requires SendGrid configuration. Please add your SendGrid API key and from email to your environment variables.
                </p>
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Status Messages */}
      {status !== 'idle' && (
        <Card>
          <CardContent className="p-4">
            <div className={`flex items-center space-x-2 ${
              status === 'success' ? 'text-green-700' : 'text-red-700'
            }`}>
              {status === 'success' ? (
                <CheckCircle className="h-5 w-5" />
              ) : (
                <AlertCircle className="h-5 w-5" />
              )}
              <span>{statusMessage}</span>
            </div>
          </CardContent>
        </Card>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recipients */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Users className="h-5 w-5" />
              <span>Recipients</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {recipients.map((email, index) => (
              <div key={index} className="flex items-center space-x-2">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => updateRecipient(index, e.target.value)}
                  placeholder="Enter email address"
                  className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
                {recipients.length > 1 && (
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() => removeRecipient(index)}
                    className="text-red-600 hover:text-red-700"
                  >
                    Remove
                  </Button>
                )}
              </div>
            ))}
            <Button
              type="button"
              variant="outline"
              onClick={addRecipient}
              className="w-full"
            >
              Add Recipient
            </Button>
          </CardContent>
        </Card>

        {/* Report Settings */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Calendar className="h-5 w-5" />
              <span>Report Settings</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Date Range */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Date Range
              </label>
              <DateRangePicker
                value={dateRange}
                onChange={setDateRange}
              />
            </div>

            {/* Report Types */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-3">
                Include in Report
              </label>
              <div className="space-y-3">
                {availableReportTypes.map((type) => (
                  <label key={type.id} className="flex items-start space-x-3 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={reportTypes.includes(type.id)}
                      onChange={() => toggleReportType(type.id)}
                      className="mt-0.5 h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                    />
                    <div>
                      <div className="font-medium text-gray-900">{type.label}</div>
                      <div className="text-sm text-gray-500">{type.description}</div>
                    </div>
                  </label>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Preview Section */}
      <Card>
        <CardHeader>
          <CardTitle>Email Preview</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="bg-gray-50 rounded-lg p-6 border-2 border-dashed border-gray-300">
            <div className="text-center text-gray-500 space-y-2">
              <Mail className="h-12 w-12 mx-auto opacity-50" />
              <p className="font-medium">Email Report Preview</p>
              <p className="text-sm">
                Your report will include {reportTypes.length} section{reportTypes.length !== 1 ? 's' : ''} 
                {' '}for the selected date range and will be sent to {recipients.filter(r => r.trim()).length} recipient{recipients.filter(r => r.trim()).length !== 1 ? 's' : ''}
              </p>
              {reportTypes.length > 0 && (
                <p className="text-sm">
                  Sections: {availableReportTypes
                    .filter(type => reportTypes.includes(type.id))
                    .map(type => type.label)
                    .join(', ')
                  }
                </p>
              )}
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}