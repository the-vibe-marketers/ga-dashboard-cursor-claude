import OpenAI from 'openai'

let openai: OpenAI | null = null

function getOpenAIClient(): OpenAI | null {
  if (!process.env.OPENAI_API_KEY) {
    return null
  }
  
  if (!openai) {
    openai = new OpenAI({
      apiKey: process.env.OPENAI_API_KEY,
    })
  }
  
  return openai
}

export interface ChatMessage {
  id: string
  role: 'user' | 'assistant'
  content: string
  timestamp: Date
  data?: any
}

export class OpenAIService {
  async processAnalyticsQuery(query: string, analyticsData?: any): Promise<string> {
    const client = getOpenAIClient()
    
    if (!client) {
      // No OpenAI API key configured, use fallback response
      return this.generateFallbackResponse(query)
    }
    
    try {
      const systemPrompt = `You are an analytics assistant helping users understand their Google Analytics data. 
      
      When users ask questions about their website analytics, provide clear, concise answers based on the data provided.
      
      Context about the data:
      - Users: Number of unique visitors
      - Sessions: Number of visits to the website
      - Pageviews: Total number of pages viewed
      - Bounce Rate: Percentage of visitors who leave after viewing only one page
      
      Always be helpful and explain analytics concepts in simple terms. If specific data is provided, reference it in your response.
      
      Current analytics data: ${analyticsData ? JSON.stringify(analyticsData) : 'No current data available'}`

      const completion = await client.chat.completions.create({
        model: 'gpt-3.5-turbo',
        messages: [
          { role: 'system', content: systemPrompt },
          { role: 'user', content: query }
        ],
        max_tokens: 500,
        temperature: 0.7,
      })

      return completion.choices[0]?.message?.content || 'I apologize, but I couldn\'t process your query. Please try rephrasing your question.'
    } catch (error) {
      console.error('OpenAI API error:', error)
      
      // Return a helpful fallback response
      return this.generateFallbackResponse(query)
    }
  }

  private generateFallbackResponse(query: string): string {
    const lowerQuery = query.toLowerCase()
    
    if (lowerQuery.includes('traffic') || lowerQuery.includes('visitors') || lowerQuery.includes('users')) {
      return 'I can help you understand your website traffic! Your dashboard shows current user and session data. Check the overview section for detailed traffic metrics and trends.'
    }
    
    if (lowerQuery.includes('yesterday') || lowerQuery.includes('today') || lowerQuery.includes('week')) {
      return 'To see traffic for specific time periods, use the date picker in your dashboard. You can select preset ranges like "Last 7 days" or choose custom dates.'
    }
    
    if (lowerQuery.includes('source') || lowerQuery.includes('channel')) {
      return 'You can view your traffic sources in the "Traffic Sources" section of your dashboard. This shows where your visitors come from - search engines, social media, direct visits, etc.'
    }
    
    if (lowerQuery.includes('bounce rate')) {
      return 'Bounce rate shows the percentage of visitors who leave your site after viewing only one page. A lower bounce rate generally indicates better user engagement.'
    }
    
    return 'I\'m here to help you understand your analytics data! Try asking questions like "How much traffic did I get yesterday?" or "What are my top traffic sources?"'
  }

  async generateInsights(analyticsData: any): Promise<string[]> {
    try {
      const insights = []
      
      // Generate basic insights from the data
      if (analyticsData.bounceRate < 30) {
        insights.push('Great engagement! Your bounce rate is below 30%, indicating visitors find your content valuable.')
      } else if (analyticsData.bounceRate > 70) {
        insights.push('Consider improving your content or page load speed. A bounce rate over 70% suggests visitors aren\'t finding what they need.')
      }
      
      if (analyticsData.sessions && analyticsData.users) {
        const sessionsPerUser = analyticsData.sessions / analyticsData.users
        if (sessionsPerUser > 1.5) {
          insights.push('Excellent! Visitors are returning to your site multiple times, showing strong user retention.')
        }
      }
      
      if (analyticsData.trends && analyticsData.trends.length > 1) {
        const recent = analyticsData.trends[analyticsData.trends.length - 1]
        const previous = analyticsData.trends[analyticsData.trends.length - 2]
        
        if (recent.users > previous.users) {
          insights.push('Your traffic is trending upward! You gained more users compared to the previous period.')
        }
      }
      
      return insights.length > 0 ? insights : ['Your analytics data looks healthy! Keep monitoring trends to identify opportunities for growth.']
    } catch (error) {
      console.error('Error generating insights:', error)
      return ['Continue monitoring your analytics to identify trends and opportunities for improvement.']
    }
  }
}