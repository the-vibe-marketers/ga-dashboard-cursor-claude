'use client'

import { useState, useEffect } from 'react'
import { useSession } from 'next-auth/react'
import { MetricsCard } from '@/components/dashboard/MetricsCard'
import { TrendChart } from '@/components/charts/TrendChart'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card'
import { useQuery } from '@tanstack/react-query'
import { Users, MousePointer, Eye, Zap, TrendingUp } from 'lucide-react'
import { getRelativeDateRange } from '@/lib/utils'

interface AnalyticsData {
  users: number
  sessions: number
  pageviews: number
  bounceRate: number
  trends?: Array<{
    date: string
    users: number
    sessions: number
    pageviews: number
  }>
}

export default function DashboardPage() {
  const { data: session } = useSession()
  const [dateRange, setDateRange] = useState(() => getRelativeDateRange(7))

  const { data: analyticsData, isLoading, error } = useQuery({
    queryKey: ['analytics-overview', dateRange.startDate, dateRange.endDate],
    queryFn: async (): Promise<AnalyticsData> => {
      const response = await fetch(
        `/api/analytics/overview?startDate=${dateRange.startDate}&endDate=${dateRange.endDate}`
      )
      if (!response.ok) {
        throw new Error('Failed to fetch analytics data')
      }
      return response.json()
    },
    enabled: !!session?.accessToken,
  })

  // Mock data for development/demo purposes
  const mockData: AnalyticsData = {
    users: 12543,
    sessions: 18294,
    pageviews: 45672,
    bounceRate: 34.2,
    trends: [
      { date: '2024-01-01', users: 1200, sessions: 1800, pageviews: 4200 },
      { date: '2024-01-02', users: 1350, sessions: 1950, pageviews: 4650 },
      { date: '2024-01-03', users: 1180, sessions: 1720, pageviews: 4100 },
      { date: '2024-01-04', users: 1420, sessions: 2100, pageviews: 5200 },
      { date: '2024-01-05', users: 1650, sessions: 2350, pageviews: 5800 },
      { date: '2024-01-06', users: 1380, sessions: 1980, pageviews: 4850 },
      { date: '2024-01-07', users: 1590, sessions: 2280, pageviews: 5600 },
    ]
  }

  const displayData = analyticsData || mockData
  const showMockNotice = !analyticsData

  if (error) {
    return (
      <div className="space-y-6">
        <div className="bg-red-50 border border-red-200 rounded-md p-4">
          <h3 className="text-lg font-medium text-red-800">Error Loading Data</h3>
          <p className="text-red-600 mt-1">
            Failed to load analytics data. Please check your configuration and try again.
          </p>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Mock Data Notice */}
      {showMockNotice && (
        <div className="bg-blue-50 border border-blue-200 rounded-md p-4">
          <h3 className="text-lg font-medium text-blue-800">Demo Mode</h3>
          <p className="text-blue-600 mt-1">
            Showing sample data. Configure your Google Analytics API keys in .env.local to see real data.
          </p>
        </div>
      )}

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <MetricsCard
          title="Total Users"
          value={displayData.users}
          change={12.5}
          changeType="increase"
          format="number"
          isLoading={isLoading}
          icon={<Users className="h-4 w-4" />}
        />
        <MetricsCard
          title="Sessions"
          value={displayData.sessions}
          change={8.2}
          changeType="increase"
          format="number"
          isLoading={isLoading}
          icon={<MousePointer className="h-4 w-4" />}
        />
        <MetricsCard
          title="Page Views"
          value={displayData.pageviews}
          change={15.3}
          changeType="increase"
          format="number"
          isLoading={isLoading}
          icon={<Eye className="h-4 w-4" />}
        />
        <MetricsCard
          title="Bounce Rate"
          value={displayData.bounceRate}
          change={-2.1}
          changeType="decrease"
          format="percentage"
          isLoading={isLoading}
          icon={<Zap className="h-4 w-4" />}
        />
      </div>

      {/* Trend Chart */}
      <Card>
        <CardHeader>
          <CardTitle>Traffic Trends</CardTitle>
        </CardHeader>
        <CardContent>
          {isLoading ? (
            <div className="h-64 bg-gray-100 rounded animate-pulse"></div>
          ) : (
            <TrendChart data={displayData.trends || []} />
          )}
        </CardContent>
      </Card>

      {/* Quick Insights */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Quick Insights</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
              <div>
                <p className="text-sm font-medium text-green-800">Peak Traffic Day</p>
                <p className="text-lg font-bold text-green-900">Friday</p>
              </div>
              <div className="text-green-600">
                <TrendingUp className="h-6 w-6" />
              </div>
            </div>
            <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
              <div>
                <p className="text-sm font-medium text-blue-800">Avg. Session Duration</p>
                <p className="text-lg font-bold text-blue-900">2:34</p>
              </div>
              <div className="text-blue-600">
                <Eye className="h-6 w-6" />
              </div>
            </div>
            <div className="flex items-center justify-between p-3 bg-purple-50 rounded-lg">
              <div>
                <p className="text-sm font-medium text-purple-800">Pages per Session</p>
                <p className="text-lg font-bold text-purple-900">2.5</p>
              </div>
              <div className="text-purple-600">
                <MousePointer className="h-6 w-6" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Top Performing Content</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {[
                { page: '/blog/analytics-guide', views: 1247, change: 23 },
                { page: '/products/dashboard', views: 983, change: 18 },
                { page: '/about', views: 756, change: -5 },
                { page: '/contact', views: 542, change: 12 },
              ].map((item, index) => (
                <div key={index} className="flex items-center justify-between p-2 hover:bg-gray-50 rounded">
                  <div>
                    <p className="text-sm font-medium text-gray-900">{item.page}</p>
                    <p className="text-xs text-gray-500">{item.views} views</p>
                  </div>
                  <div className={`text-sm ${item.change > 0 ? 'text-green-600' : 'text-red-600'}`}>
                    {item.change > 0 ? '+' : ''}{item.change}%
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}