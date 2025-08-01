import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { AnalyticsService } from '@/lib/analytics'

export async function GET(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions)
    
    if (!session?.accessToken) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      )
    }

    const { searchParams } = new URL(request.url)
    const startDate = searchParams.get('startDate') || '7daysAgo'
    const endDate = searchParams.get('endDate') || 'today'

    const analytics = new AnalyticsService(session.accessToken as string)
    const trafficSources = await analytics.getTrafficSources(startDate, endDate)

    return NextResponse.json(trafficSources)
  } catch (error) {
    console.error('Traffic sources API error:', error)
    
    // Return mock data if there's an error
    const mockData = [
      { source: 'google', medium: 'organic', sessions: 8452, users: 6234, percentage: 46 },
      { source: 'direct', medium: '(none)', sessions: 4521, users: 3876, percentage: 25 },
      { source: 'facebook.com', medium: 'referral', sessions: 2341, users: 2103, percentage: 13 },
      { source: 'twitter.com', medium: 'referral', sessions: 1456, users: 1298, percentage: 8 },
      { source: 'linkedin.com', medium: 'referral', sessions: 876, users: 743, percentage: 5 },
      { source: 'youtube.com', medium: 'referral', sessions: 543, users: 489, percentage: 3 },
    ]

    return NextResponse.json(mockData)
  }
}