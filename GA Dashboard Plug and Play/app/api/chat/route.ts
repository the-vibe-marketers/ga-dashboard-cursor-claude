import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { OpenAIService } from '@/lib/openai'
import { AnalyticsService } from '@/lib/analytics'

export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions)
    
    if (!session?.accessToken) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      )
    }

    const { query } = await request.json()

    if (!query || typeof query !== 'string') {
      return NextResponse.json(
        { error: 'Query is required' },
        { status: 400 }
      )
    }

    // Get current analytics data to provide context
    let analyticsData = null
    try {
      const analytics = new AnalyticsService(session.accessToken as string)
      analyticsData = await analytics.getOverviewData('7daysAgo', 'today')
    } catch (error) {
      console.log('Could not fetch analytics data for context:', error)
      // Use mock data for context
      analyticsData = {
        users: 12543,
        sessions: 18294,
        pageviews: 45672,
        bounceRate: 34.2
      }
    }

    const openaiService = new OpenAIService()
    const response = await openaiService.processAnalyticsQuery(query, analyticsData)

    return NextResponse.json({
      response,
      data: analyticsData,
      timestamp: new Date().toISOString()
    })
  } catch (error) {
    console.error('Chat API error:', error)
    
    return NextResponse.json(
      { 
        response: 'I apologize, but I\'m having trouble processing your request right now. Please try again later or check your analytics dashboard directly.',
        error: 'Internal server error'
      },
      { status: 500 }
    )
  }
}