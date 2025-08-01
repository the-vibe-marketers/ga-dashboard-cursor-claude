import { BetaAnalyticsDataClient } from '@google-analytics/data';
import { google } from 'googleapis';

export interface AnalyticsOverview {
  users: number;
  sessions: number;
  pageviews: number;
  bounceRate: number;
  trends?: Array<{
    date: string;
    users: number;
    sessions: number;
    pageviews: number;
  }>;
}

export interface TrafficSource {
  source: string;
  medium: string;
  sessions: number;
  users: number;
  percentage: number;
}

export interface TopPage {
  path: string;
  title: string;
  pageviews: number;
  uniquePageviews: number;
  avgTimeOnPage: number;
  bounceRate: number;
}

export interface AudienceInsight {
  country?: string;
  city?: string;
  deviceCategory?: string;
  operatingSystem?: string;
  browser?: string;
  users: number;
  sessions: number;
  percentage: number;
}

export class AnalyticsService {
  private analyticsDataClient: BetaAnalyticsDataClient;
  private propertyId: string;

  constructor(accessToken: string) {
    const auth = new google.auth.OAuth2();
    auth.setCredentials({ access_token: accessToken });
    
    this.analyticsDataClient = new BetaAnalyticsDataClient({
      auth: auth as any
    });
    
    this.propertyId = `properties/${process.env.GA4_PROPERTY_ID}`;
  }

  async getOverviewData(startDate: string, endDate: string): Promise<AnalyticsOverview> {
    try {
      const [response] = await this.analyticsDataClient.runReport({
        property: this.propertyId,
        dateRanges: [{ startDate, endDate }],
        metrics: [
          { name: 'sessions' },
          { name: 'users' },
          { name: 'screenPageViews' },
          { name: 'bounceRate' }
        ],
      });

      return this.formatOverviewData(response);
    } catch (error) {
      console.error('Error fetching overview data:', error);
      throw new Error('Failed to fetch analytics overview data');
    }
  }

  async getTrendData(startDate: string, endDate: string): Promise<AnalyticsOverview['trends']> {
    try {
      const [response] = await this.analyticsDataClient.runReport({
        property: this.propertyId,
        dateRanges: [{ startDate, endDate }],
        dimensions: [{ name: 'date' }],
        metrics: [
          { name: 'sessions' },
          { name: 'users' },
          { name: 'screenPageViews' }
        ],
        orderBys: [{ dimension: { dimensionName: 'date' } }]
      });

      return this.formatTrendData(response);
    } catch (error) {
      console.error('Error fetching trend data:', error);
      return [];
    }
  }

  async getTrafficSources(startDate: string, endDate: string): Promise<TrafficSource[]> {
    try {
      const [response] = await this.analyticsDataClient.runReport({
        property: this.propertyId,
        dateRanges: [{ startDate, endDate }],
        dimensions: [
          { name: 'sessionSource' },
          { name: 'sessionMedium' }
        ],
        metrics: [
          { name: 'sessions' },
          { name: 'users' }
        ],
        orderBys: [{ metric: { metricName: 'sessions' }, desc: true }],
        limit: 10
      });

      return this.formatTrafficSources(response);
    } catch (error) {
      console.error('Error fetching traffic sources:', error);
      return [];
    }
  }

  async getTopPages(startDate: string, endDate: string): Promise<TopPage[]> {
    try {
      const [response] = await this.analyticsDataClient.runReport({
        property: this.propertyId,
        dateRanges: [{ startDate, endDate }],
        dimensions: [
          { name: 'pagePath' },
          { name: 'pageTitle' }
        ],
        metrics: [
          { name: 'screenPageViews' },
          { name: 'averageSessionDuration' },
          { name: 'bounceRate' }
        ],
        orderBys: [{ metric: { metricName: 'screenPageViews' }, desc: true }],
        limit: 10
      });

      return this.formatTopPages(response);
    } catch (error) {
      console.error('Error fetching top pages:', error);
      return [];
    }
  }

  async getAudienceInsights(startDate: string, endDate: string, dimension: string): Promise<AudienceInsight[]> {
    try {
      const [response] = await this.analyticsDataClient.runReport({
        property: this.propertyId,
        dateRanges: [{ startDate, endDate }],
        dimensions: [{ name: dimension }],
        metrics: [
          { name: 'users' },
          { name: 'sessions' }
        ],
        orderBys: [{ metric: { metricName: 'users' }, desc: true }],
        limit: 10
      });

      return this.formatAudienceInsights(response, dimension);
    } catch (error) {
      console.error('Error fetching audience insights:', error);
      return [];
    }
  }

  async queryWithNaturalLanguage(query: string, startDate?: string, endDate?: string): Promise<any> {
    // This would be used with OpenAI to interpret the query
    // and map it to appropriate GA4 API calls
    const defaultStartDate = startDate || '7daysAgo';
    const defaultEndDate = endDate || 'today';

    // Simple query mapping - in reality, this would use OpenAI
    if (query.toLowerCase().includes('traffic') || query.toLowerCase().includes('visitors')) {
      return this.getOverviewData(defaultStartDate, defaultEndDate);
    }
    
    if (query.toLowerCase().includes('sources') || query.toLowerCase().includes('channels')) {
      return this.getTrafficSources(defaultStartDate, defaultEndDate);
    }
    
    if (query.toLowerCase().includes('pages') || query.toLowerCase().includes('content')) {
      return this.getTopPages(defaultStartDate, defaultEndDate);
    }

    // Default to overview
    return this.getOverviewData(defaultStartDate, defaultEndDate);
  }

  private formatOverviewData(response: any): AnalyticsOverview {
    const row = response.rows?.[0];
    if (!row) {
      return { users: 0, sessions: 0, pageviews: 0, bounceRate: 0 };
    }

    return {
      sessions: parseInt(row.metricValues[0]?.value || '0'),
      users: parseInt(row.metricValues[1]?.value || '0'),
      pageviews: parseInt(row.metricValues[2]?.value || '0'),
      bounceRate: parseFloat(row.metricValues[3]?.value || '0')
    };
  }

  private formatTrendData(response: any): AnalyticsOverview['trends'] {
    return response.rows?.map((row: any) => ({
      date: row.dimensionValues[0]?.value,
      sessions: parseInt(row.metricValues[0]?.value || '0'),
      users: parseInt(row.metricValues[1]?.value || '0'),
      pageviews: parseInt(row.metricValues[2]?.value || '0')
    })) || [];
  }

  private formatTrafficSources(response: any): TrafficSource[] {
    const totalSessions = response.rows?.reduce((sum: number, row: any) => 
      sum + parseInt(row.metricValues[0]?.value || '0'), 0) || 1;

    return response.rows?.map((row: any) => {
      const sessions = parseInt(row.metricValues[0]?.value || '0');
      return {
        source: row.dimensionValues[0]?.value || 'Unknown',
        medium: row.dimensionValues[1]?.value || 'Unknown',
        sessions,
        users: parseInt(row.metricValues[1]?.value || '0'),
        percentage: Math.round((sessions / totalSessions) * 100)
      };
    }) || [];
  }

  private formatTopPages(response: any): TopPage[] {
    return response.rows?.map((row: any) => ({
      path: row.dimensionValues[0]?.value || '',
      title: row.dimensionValues[1]?.value || 'Unknown',
      pageviews: parseInt(row.metricValues[0]?.value || '0'),
      uniquePageviews: parseInt(row.metricValues[0]?.value || '0'), // GA4 doesn't have unique pageviews
      avgTimeOnPage: parseFloat(row.metricValues[1]?.value || '0'),
      bounceRate: parseFloat(row.metricValues[2]?.value || '0')
    })) || [];
  }

  private formatAudienceInsights(response: any, dimension: string): AudienceInsight[] {
    const totalUsers = response.rows?.reduce((sum: number, row: any) => 
      sum + parseInt(row.metricValues[0]?.value || '0'), 0) || 1;

    return response.rows?.map((row: any) => {
      const users = parseInt(row.metricValues[0]?.value || '0');
      const insight: AudienceInsight = {
        users,
        sessions: parseInt(row.metricValues[1]?.value || '0'),
        percentage: Math.round((users / totalUsers) * 100)
      };

      // Set the appropriate property based on dimension
      const value = row.dimensionValues[0]?.value || 'Unknown';
      switch (dimension) {
        case 'country':
          insight.country = value;
          break;
        case 'city':
          insight.city = value;
          break;
        case 'deviceCategory':
          insight.deviceCategory = value;
          break;
        case 'operatingSystem':
          insight.operatingSystem = value;
          break;
        case 'browser':
          insight.browser = value;
          break;
      }

      return insight;
    }) || [];
  }
}