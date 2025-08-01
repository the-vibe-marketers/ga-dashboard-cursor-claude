'use client'

import { ChatInterface } from '@/components/dashboard/ChatInterface'

export default function ChatPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
          Analytics Chat
        </h1>
        <p className="text-gray-600 dark:text-gray-400 mt-2">
          Ask questions about your analytics data in natural language
        </p>
      </div>

      <div className="max-w-4xl mx-auto">
        <ChatInterface />
      </div>

      <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-4">
        <h3 className="font-medium text-blue-900 dark:text-blue-100 mb-2">
          💡 Tips for better results
        </h3>
        <ul className="text-sm text-blue-800 dark:text-blue-200 space-y-1">
          <li>• Be specific about time periods: "yesterday", "last week", "this month"</li>
          <li>• Ask about metrics: "users", "sessions", "bounce rate", "traffic sources"</li>
          <li>• Request comparisons: "compared to last month", "vs previous period"</li>
          <li>• Ask for insights: "what should I focus on?", "any trends I should know?"</li>
        </ul>
      </div>
    </div>
  )
}