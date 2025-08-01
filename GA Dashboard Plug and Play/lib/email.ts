import sgMail from '@sendgrid/mail'

if (process.env.SENDGRID_API_KEY) {
  sgMail.setApiKey(process.env.SENDGRID_API_KEY)
}

export interface EmailSchedule {
  id: string
  recipients: string[]
  frequency: 'daily' | 'weekly' | 'monthly'
  reportTypes: string[]
  isActive: boolean
  lastSent?: Date
  nextSend?: Date
}

export interface ReportData {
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
  trafficSources?: Array<{
    source: string
    medium: string
    sessions: number
    users: number
    percentage: number
  }>
  topPages?: Array<{
    path: string
    title: string
    pageviews: number
    uniquePageviews: number
    avgTimeOnPage: number
    bounceRate: number
  }>
}

export class EmailService {
  private fromEmail: string

  constructor() {
    this.fromEmail = process.env.SENDGRID_FROM_EMAIL || 'noreply@example.com'
  }

  async sendReport(
    recipients: string[], 
    subject: string, 
    reportData: ReportData,
    dateRange: { startDate: string; endDate: string }
  ): Promise<void> {
    if (!process.env.SENDGRID_API_KEY) {
      throw new Error('SendGrid API key is not configured')
    }

    const htmlContent = this.generateReportHTML(reportData, dateRange)
    
    const msg = {
      to: recipients,
      from: this.fromEmail,
      subject,
      html: htmlContent,
    }

    try {
      await sgMail.sendMultiple(msg)
      console.log('Email report sent successfully to:', recipients)
    } catch (error) {
      console.error('Email send error:', error)
      throw new Error('Failed to send email report')
    }
  }

  generateReportHTML(data: ReportData, dateRange: { startDate: string; endDate: string }): string {
    const formatNumber = (num: number) => num.toLocaleString()
    const formatPercentage = (num: number) => `${num.toFixed(1)}%`
    
    return `
      <!DOCTYPE html>
      <html lang="en">
      <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Analytics Report</title>
        <style>
          body { 
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
            line-height: 1.6;
            color: #333;
            max-width: 600px;
            margin: 0 auto;
            padding: 20px;
            background-color: #f8f9fa;
          }
          .header { 
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            color: white;
            padding: 30px 20px;
            border-radius: 10px 10px 0 0;
            text-align: center;
          }
          .header h1 { 
            margin: 0;
            font-size: 28px;
            font-weight: 600;
          }
          .header p { 
            margin: 10px 0 0 0;
            opacity: 0.9;
            font-size: 16px;
          }
          .content { 
            background: white;
            padding: 0;
            border-radius: 0 0 10px 10px;
            box-shadow: 0 4px 12px rgba(0,0,0,0.1);
          }
          .date-range {
            background-color: #e3f2fd;
            padding: 15px 20px;
            border-left: 4px solid #2196f3;
            margin: 0;
            font-weight: 500;
            color: #1565c0;
          }
          .metrics-grid { 
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 0;
            margin: 0;
          }
          .metric { 
            padding: 25px 20px;
            text-align: center;
            border-bottom: 1px solid #e0e0e0;
            border-right: 1px solid #e0e0e0;
          }
          .metric:nth-child(even) { border-right: none; }
          .metric:nth-last-child(-n+2) { border-bottom: none; }
          .metric h3 { 
            margin: 0 0 8px 0;
            font-size: 14px;
            font-weight: 500;
            color: #666;
            text-transform: uppercase;
            letter-spacing: 0.5px;
          }
          .metric .value { 
            font-size: 32px;
            font-weight: 700;
            color: #2c3e50;
            margin: 0;
          }
          .section { 
            padding: 25px 20px;
            border-top: 1px solid #e0e0e0;
          }
          .section h2 { 
            margin: 0 0 20px 0;
            font-size: 20px;
            font-weight: 600;
            color: #2c3e50;
          }
          .trend-item { 
            display: flex;
            justify-content: space-between;
            align-items: center;
            padding: 12px 0;
            border-bottom: 1px solid #f0f0f0;
          }
          .trend-item:last-child { border-bottom: none; }
          .trend-item .date { 
            font-weight: 500;
            color: #555;
          }
          .trend-item .users { 
            font-weight: 600;
            color: #2196f3;
          }
          .traffic-source { 
            display: flex;
            justify-content: space-between;
            align-items: center;
            padding: 12px 0;
            border-bottom: 1px solid #f0f0f0;
          }
          .traffic-source:last-child { border-bottom: none; }
          .source-info .source { 
            font-weight: 500;
            color: #333;
          }
          .source-info .medium { 
            font-size: 12px;
            color: #666;
            text-transform: capitalize;
          }
          .source-stats { 
            text-align: right;
          }
          .source-stats .sessions { 
            font-weight: 600;
            color: #4caf50;
          }
          .source-stats .percentage { 
            font-size: 12px;
            color: #666;
          }
          .page-item { 
            padding: 12px 0;
            border-bottom: 1px solid #f0f0f0;
          }
          .page-item:last-child { border-bottom: none; }
          .page-path { 
            font-weight: 500;
            color: #333;
            margin-bottom: 4px;
          }
          .page-stats { 
            font-size: 12px;
            color: #666;
          }
          .footer { 
            text-align: center;
            padding: 20px;
            color: #666;
            font-size: 12px;
          }
          .footer a { 
            color: #2196f3;
            text-decoration: none;
          }
          @media (max-width: 480px) {
            .metrics-grid { grid-template-columns: 1fr; }
            .metric { border-right: none; }
          }
        </style>
      </head>
      <body>
        <div class="header">
          <h1>📊 Analytics Report</h1>
          <p>Your website performance summary</p>
        </div>
        
        <div class="content">
          <div class="date-range">
            📅 Report Period: ${this.formatDateRange(dateRange.startDate, dateRange.endDate)}
          </div>
          
          <div class="metrics-grid">
            <div class="metric">
              <h3>Total Users</h3>
              <div class="value">${formatNumber(data.users)}</div>
            </div>
            <div class="metric">
              <h3>Sessions</h3>
              <div class="value">${formatNumber(data.sessions)}</div>
            </div>
            <div class="metric">
              <h3>Page Views</h3>
              <div class="value">${formatNumber(data.pageviews)}</div>
            </div>
            <div class="metric">
              <h3>Bounce Rate</h3>
              <div class="value">${formatPercentage(data.bounceRate)}</div>
            </div>
          </div>
          
          ${data.trends && data.trends.length > 0 ? this.generateTrendsSection(data.trends) : ''}
          
          ${data.trafficSources && data.trafficSources.length > 0 ? this.generateTrafficSourcesSection(data.trafficSources) : ''}
          
          ${data.topPages && data.topPages.length > 0 ? this.generateTopPagesSection(data.topPages) : ''}
        </div>
        
        <div class="footer">
          <p>
            Generated by <a href="#" target="_blank">Analytics Dashboard</a><br>
            Report created on ${new Date().toLocaleDateString('en-US', { 
              weekday: 'long', 
              year: 'numeric', 
              month: 'long', 
              day: 'numeric' 
            })}
          </p>
        </div>
      </body>
      </html>
    `
  }

  private generateTrendsSection(trends: ReportData['trends']): string {
    if (!trends || trends.length === 0) return ''
    
    const recentTrends = trends.slice(-7) // Last 7 days
    
    return `
      <div class="section">
        <h2>📈 Daily Trends (Last 7 Days)</h2>
        ${recentTrends.map(trend => `
          <div class="trend-item">
            <span class="date">${this.formatDate(trend.date)}</span>
            <span class="users">${trend.users.toLocaleString()} users</span>
          </div>
        `).join('')}
      </div>
    `
  }

  private generateTrafficSourcesSection(sources: ReportData['trafficSources']): string {
    if (!sources || sources.length === 0) return ''
    
    const topSources = sources.slice(0, 5) // Top 5 sources
    
    return `
      <div class="section">
        <h2>🌐 Top Traffic Sources</h2>
        ${topSources.map(source => `
          <div class="traffic-source">
            <div class="source-info">
              <div class="source">${this.capitalizeFirst(source.source)}</div>
              <div class="medium">${source.medium}</div>
            </div>
            <div class="source-stats">
              <div class="sessions">${source.sessions.toLocaleString()}</div>
              <div class="percentage">${source.percentage}%</div>
            </div>
          </div>
        `).join('')}
      </div>
    `
  }

  private generateTopPagesSection(pages: ReportData['topPages']): string {
    if (!pages || pages.length === 0) return ''
    
    const topPages = pages.slice(0, 5) // Top 5 pages
    
    return `
      <div class="section">
        <h2>📄 Top Performing Pages</h2>
        ${topPages.map(page => `
          <div class="page-item">
            <div class="page-path">${page.path}</div>
            <div class="page-stats">
              ${page.pageviews.toLocaleString()} views • 
              ${page.bounceRate.toFixed(1)}% bounce rate • 
              ${this.formatDuration(page.avgTimeOnPage)} avg. time
            </div>
          </div>
        `).join('')}
      </div>
    `
  }

  private formatDateRange(startDate: string, endDate: string): string {
    const start = new Date(startDate)
    const end = new Date(endDate)
    
    const options: Intl.DateTimeFormatOptions = { 
      month: 'short', 
      day: 'numeric', 
      year: 'numeric' 
    }
    
    return `${start.toLocaleDateString('en-US', options)} - ${end.toLocaleDateString('en-US', options)}`
  }

  private formatDate(dateString: string): string {
    const date = new Date(dateString)
    return date.toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric' 
    })
  }

  private formatDuration(seconds: number): string {
    const minutes = Math.floor(seconds / 60)
    const remainingSeconds = Math.floor(seconds % 60)
    return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`
  }

  private capitalizeFirst(str: string): string {
    return str.charAt(0).toUpperCase() + str.slice(1)
  }

  async testEmailConfiguration(): Promise<boolean> {
    try {
      if (!process.env.SENDGRID_API_KEY) {
        throw new Error('SendGrid API key not configured')
      }
      
      if (!process.env.SENDGRID_FROM_EMAIL) {
        throw new Error('SendGrid from email not configured')
      }
      
      // Test with a simple verification email (won't actually send)
      return true
    } catch (error) {
      console.error('Email configuration test failed:', error)
      return false
    }
  }

  generateInsightsSummary(data: ReportData): string {
    const insights: string[] = []
    
    // Traffic insights
    if (data.bounceRate < 30) {
      insights.push("🎉 Excellent engagement! Your bounce rate is very low, indicating visitors find your content valuable.")
    } else if (data.bounceRate > 70) {
      insights.push("⚠️ High bounce rate detected. Consider improving page load speed or content relevance.")
    }
    
    // Session quality
    if (data.sessions && data.users) {
      const sessionsPerUser = data.sessions / data.users
      if (sessionsPerUser > 1.5) {
        insights.push("🔄 Great user retention! Visitors are returning to your site multiple times.")
      }
    }
    
    // Growth trends
    if (data.trends && data.trends.length > 1) {
      const recent = data.trends[data.trends.length - 1]
      const previous = data.trends[data.trends.length - 2]
      
      if (recent.users > previous.users * 1.1) {
        insights.push("📈 Strong growth! Your traffic is trending upward significantly.")
      } else if (recent.users < previous.users * 0.9) {
        insights.push("📉 Traffic decline noted. Consider reviewing recent changes or seasonal factors.")
      }
    }
    
    return insights.length > 0 
      ? insights.join(' ')
      : "Your analytics data shows healthy performance across key metrics."
  }
}