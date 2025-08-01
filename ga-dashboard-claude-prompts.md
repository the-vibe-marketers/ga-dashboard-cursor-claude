# Google Analytics Dashboard - Claude Code Prompts

## Initial Project Setup Prompts

### 1. Project Initialization
```
Create a new Next.js 14 project called "ga-dashboard" with TypeScript, Tailwind CSS, and ESLint. Set up the basic folder structure for a Google Analytics dashboard with the following features:
- Google Analytics 4 integration
- Natural language Q&A interface
- Email reporting with SendGrid
- Multiple report types (overview, traffic sources, top pages, audience, conversions, devices)
- Clean, professional UI with Tailwind CSS

Include all necessary dependencies and create a basic project structure.
```

### 2. Environment Configuration
```
Set up environment variables and configuration for a Google Analytics dashboard project. I need:
- Google Analytics 4 API integration with OAuth2
- SendGrid email API
- OpenAI API for natural language processing
- Proper TypeScript configuration
- Next.js API routes setup

Create the .env.local template with all required variables and explain each one.
```

## Authentication & API Integration Prompts

### 3. Google Analytics OAuth Setup
```
Implement Google Analytics 4 OAuth2 authentication for a Next.js app. Create:
1. OAuth2 login route that redirects to Google
2. Callback route to handle the authorization code
3. Token management with refresh token support
4. Middleware to protect API routes
5. Analytics service class to interact with GA4 Data API

Use the googleapis library and follow security best practices.
```

### 4. Analytics Data Service
```
Create a comprehensive Google Analytics service class that can:
1. Fetch overview metrics (users, sessions, pageviews, bounce rate)
2. Get traffic sources data with proper formatting
3. Retrieve top pages with engagement metrics
4. Pull audience insights (demographics, geography, devices)
5. Gather conversion data and events
6. Handle date range queries and period comparisons
7. Format data for frontend consumption
8. Implement proper error handling and caching

Make it modular and reusable across different report types.
```

## Frontend Dashboard Prompts

### 5. Dashboard Layout & Navigation
```
Design and implement a professional dashboard layout for a Google Analytics app with:
1. Responsive sidebar navigation with icons
2. Top header with user info and logout
3. Main content area with proper spacing
4. Mobile-responsive design using Tailwind CSS
5. Navigation items for: Overview, Traffic Sources, Top Pages, Audience, Conversions, Devices
6. Modern UI with proper typography and color scheme
7. Loading states and skeleton screens

Follow modern dashboard design patterns and ensure accessibility.
```

### 6. Overview Dashboard Component
```
Create a comprehensive analytics overview dashboard component that displays:
1. Key metrics cards (Users, Sessions, Pageviews, Bounce Rate) with trend indicators
2. Interactive date range picker with quick presets (7 days, 30 days, 90 days, custom)
3. Trend charts using Recharts library
4. Period-over-period comparison functionality
5. Real-time data updates
6. Error handling and loading states
7. Export functionality for reports

Use TypeScript, React hooks, and Tailwind CSS for styling.
```

### 7. Individual Report Pages
```
Create individual report page components for:
1. Traffic Sources - pie charts and tables showing channel breakdown
2. Top Pages - ranked list with engagement metrics
3. Audience Insights - demographics, geography, and behavior data
4. Conversion Tracking - goals and events with funnel analysis
5. Device Breakdown - mobile vs desktop performance

Each page should have:
- Data visualization appropriate to the content
- Export functionality
- Date range filtering
- Loading and error states
- Responsive design
```

## Natural Language Q&A Feature Prompts

### 8. AI Chat Interface
```
Build an intelligent chat interface for querying Google Analytics data using natural language. Features needed:
1. Chat UI with message history
2. Integration with OpenAI API to interpret user queries
3. Query parsing to extract date ranges, metrics, and filters
4. Dynamic GA4 API calls based on parsed queries
5. Formatted responses with actual data
6. Example queries for users to try
7. Conversation context management
8. Error handling for ambiguous queries

Make responses conversational but data-accurate.
```

### 9. Query Processing Engine
```
Create a smart query processing system that:
1. Takes natural language input like "How much traffic did I get last week?"
2. Uses OpenAI to parse intent and extract parameters
3. Maps to appropriate Google Analytics metrics and dimensions
4. Handles date parsing ("yesterday", "last month", "March 15th")
5. Formats responses in natural language with actual data
6. Supports follow-up questions with context
7. Validates queries and provides helpful suggestions
8. Caches common queries for performance

Include comprehensive error handling and user guidance.
```

## Email Automation Prompts

### 10. Email Reporting System
```
Implement an automated email reporting system with:
1. Schedule setup interface (daily, weekly, monthly)
2. Recipient management (multiple emails)
3. Report customization (which sections to include)
4. HTML email template generation with analytics data
5. SendGrid integration for reliable delivery
6. Preview functionality before sending
7. Send history and delivery tracking
8. Beautiful, professional email templates

Ensure emails are mobile-responsive and include proper analytics data formatting.
```

### 11. Report Scheduling & Automation
```
Create a comprehensive scheduling system for automated analytics reports:
1. Cron job setup for scheduled reports
2. Database schema for storing schedules
3. Background job processing
4. Email template customization per schedule
5. Delivery confirmation and error handling
6. User management of multiple schedules
7. Report performance tracking
8. Timezone handling for global users

Include admin interface for managing all scheduled reports.
```

## Advanced Features Prompts

### 12. Data Export & Sharing
```
Implement comprehensive data export and sharing features:
1. PDF report generation with charts and tables
2. CSV export for raw data
3. Share dashboard views via unique URLs
4. Print-optimized layouts
5. Bulk export across multiple date ranges
6. Scheduled export delivery
7. White-label report options
8. Social media sharing integration

Ensure exports maintain data formatting and visual appeal.
```

### 13. Performance Optimization
```
Optimize the Google Analytics dashboard for performance:
1. Implement intelligent caching for GA4 API responses
2. Add pagination for large datasets
3. Lazy loading for dashboard components
4. Bundle optimization and code splitting
5. Image optimization for charts and graphics
6. Service worker for offline functionality
7. Progressive loading strategies
8. Memory management for long-running sessions

Focus on Core Web Vitals and user experience metrics.
```

## Deployment & Production Prompts

### 14. Security Hardening
```
Implement comprehensive security measures for the analytics dashboard:
1. API rate limiting and request validation
2. Input sanitization and XSS protection
3. CSRF token implementation
4. Secure cookie handling
5. Environment variable encryption
6. API key rotation strategies
7. User session management
8. Error handling that doesn't expose sensitive data

Follow OWASP security guidelines and implement defense in depth.
```

### 15. Production Deployment
```
Set up production deployment for the Google Analytics dashboard:
1. Vercel/Netlify deployment configuration
2. Environment variable management
3. Domain setup and SSL certificates
4. Error monitoring with Sentry
5. Performance monitoring
6. Database setup (if needed)
7. CDN configuration for assets
8. Backup and disaster recovery

Include monitoring, logging, and alerting setup.
```

## Testing & Quality Assurance Prompts

### 16. Comprehensive Testing Suite
```
Create a complete testing strategy for the analytics dashboard:
1. Unit tests for analytics service functions
2. Integration tests for API endpoints
3. Component testing with React Testing Library
4. E2E tests with Cypress for critical user flows
5. Performance testing for data loading
6. Security testing for authentication flows
7. Mobile responsiveness testing
8. Cross-browser compatibility testing

Include test data mocking and continuous integration setup.
```

### 17. Error Handling & User Experience
```
Implement robust error handling and user experience improvements:
1. Global error boundary for React components
2. Graceful API failure handling
3. User-friendly error messages
4. Retry mechanisms for failed requests
5. Offline state detection and messaging
6. Loading state management
7. Toast notifications for user actions
8. Help documentation and tooltips

Ensure users always know what's happening and what to do next.
```

## Maintenance & Monitoring Prompts

### 18. Analytics & Monitoring
```
Set up comprehensive monitoring for the dashboard application:
1. Application performance monitoring (APM)
2. Error tracking and alerting
3. User behavior analytics
4. API usage monitoring
5. Cost tracking for external APIs
6. Database performance monitoring
7. Uptime monitoring and alerting
8. Custom dashboard for application health

Include automated reporting and escalation procedures.
```

### 19. Documentation & Knowledge Base
```
Create comprehensive documentation for the analytics dashboard:
1. User guide with screenshots and tutorials
2. API documentation for developers
3. Deployment and configuration guide
4. Troubleshooting and FAQ section
5. Security best practices guide
6. Data privacy and compliance documentation
7. Feature roadmap and changelog
8. Video tutorials for complex features

Make documentation searchable and regularly updated.
```

## Troubleshooting Prompts

### 20. Common Issues & Solutions
```
Help me debug and resolve common issues in the Google Analytics dashboard:
1. GA4 API authentication failures
2. Rate limiting and quota exceeded errors
3. Data discrepancies between dashboard and GA4
4. Email delivery failures with SendGrid
5. Performance issues with large datasets
6. OpenAI API timeout and error handling
7. CORS issues in production
8. Memory leaks in React components

Provide specific debugging steps and prevention strategies.
```

## Example Usage Prompts

When using Claude Code to build this dashboard, you can use these prompts in sequence:

1. **Start with project setup**: Use prompts 1-2
2. **Build authentication**: Use prompts 3-4
3. **Create frontend**: Use prompts 5-7
4. **Add AI features**: Use prompts 8-9
5. **Implement automation**: Use prompts 10-11
6. **Polish and deploy**: Use prompts 14-15
7. **Test and monitor**: Use prompts 16-18

Each prompt is designed to be comprehensive enough for Claude Code to understand the full context and requirements while being specific enough to produce production-ready code.