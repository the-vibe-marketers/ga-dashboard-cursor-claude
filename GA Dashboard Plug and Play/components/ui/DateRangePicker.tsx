'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import { Calendar, ChevronDown } from 'lucide-react'
import { getRelativeDateRange, formatDate } from '@/lib/utils'

interface DateRange {
  startDate: string
  endDate: string
}

interface DateRangePickerProps {
  value?: DateRange
  onChange?: (range: DateRange) => void
}

const presetRanges = [
  { label: 'Last 7 days', days: 7 },
  { label: 'Last 30 days', days: 30 },
  { label: 'Last 90 days', days: 90 },
  { label: 'Last 6 months', days: 180 },
  { label: 'Last year', days: 365 },
]

export function DateRangePicker({ value, onChange }: DateRangePickerProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [selectedRange, setSelectedRange] = useState<DateRange>(
    value || getRelativeDateRange(7)
  )

  const handlePresetSelect = (days: number) => {
    const newRange = getRelativeDateRange(days)
    setSelectedRange(newRange)
    onChange?.(newRange)
    setIsOpen(false)
  }

  const currentLabel = presetRanges.find(
    range => {
      const testRange = getRelativeDateRange(range.days)
      return testRange.startDate === selectedRange.startDate && 
             testRange.endDate === selectedRange.endDate
    }
  )?.label || `${formatDate(selectedRange.startDate)} - ${formatDate(selectedRange.endDate)}`

  return (
    <div className="relative">
      <Button
        variant="outline"
        onClick={() => setIsOpen(!isOpen)}
        className="w-full justify-between min-w-[200px]"
      >
        <div className="flex items-center space-x-2">
          <Calendar className="w-4 h-4" />
          <span className="text-sm">{currentLabel}</span>
        </div>
        <ChevronDown className="w-4 h-4" />
      </Button>

      {isOpen && (
        <>
          <div 
            className="fixed inset-0 z-10" 
            onClick={() => setIsOpen(false)}
          />
          <Card className="absolute top-full mt-2 w-64 p-2 z-20 shadow-lg">
            <div className="space-y-1">
              {presetRanges.map((range) => (
                <button
                  key={range.days}
                  onClick={() => handlePresetSelect(range.days)}
                  className="w-full text-left px-3 py-2 text-sm hover:bg-gray-100 dark:hover:bg-gray-700 rounded-md transition-colors"
                >
                  {range.label}
                </button>
              ))}
            </div>
            
            <div className="border-t border-gray-200 dark:border-gray-700 mt-2 pt-2">
              <div className="px-3 py-2">
                <p className="text-xs text-gray-500 dark:text-gray-400 mb-2">
                  Custom Range
                </p>
                <div className="space-y-2">
                  <input
                    type="date"
                    value={selectedRange.startDate}
                    onChange={(e) => {
                      const newRange = { ...selectedRange, startDate: e.target.value }
                      setSelectedRange(newRange)
                      onChange?.(newRange)
                    }}
                    className="w-full px-2 py-1 text-xs border border-gray-300 rounded"
                  />
                  <input
                    type="date"
                    value={selectedRange.endDate}
                    onChange={(e) => {
                      const newRange = { ...selectedRange, endDate: e.target.value }
                      setSelectedRange(newRange)
                      onChange?.(newRange)
                    }}
                    className="w-full px-2 py-1 text-xs border border-gray-300 rounded"
                  />
                </div>
              </div>
            </div>
          </Card>
        </>
      )}
    </div>
  )
}