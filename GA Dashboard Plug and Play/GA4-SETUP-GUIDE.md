# 🔧 Complete GA4 Setup Guide

**Step-by-step instructions to connect Google Analytics 4 to your dashboard**

This guide will walk you through setting up all the Google services needed to connect your GA4 data to the dashboard. **Allow 15-20 minutes for complete setup.**

## 📋 What You'll Need

- Google account with access to your Google Analytics
- Google Analytics 4 property with data (not Universal Analytics)
- Admin access to your GA4 property
- Web browser (Chrome recommended)
- **15-20 minutes** for complete setup
- **Notepad or password manager** to save API keys securely

## 🎯 Overview: What We're Setting Up

This guide configures **4 essential services** that power your dashboard:

1. **Google Cloud Console** - API access and OAuth2 authentication
2. **Google Analytics 4** - Data source and permissions  
3. **SendGrid** - Email delivery for automated reports
4. **OpenAI** - Natural language query processing

**After setup, your dashboard will:**
- ✅ Display real GA4 data instead of sample data
- ✅ Send beautiful email reports automatically
- ✅ Answer questions in plain English about your analytics
- ✅ Work securely with enterprise-grade authentication

## 🚀 Step 1: Google Cloud Console Setup

### 1.1 Create or Select Project
1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Sign in with your Google account
3. **Create New Project:**
   - Click "Select a project" dropdown at the top
   - Click "New Project"
   - Name: `GA Dashboard Project` (or your preferred name)
   - Click "Create"
4. **Or Select Existing Project** if you already have one

### 1.2 Enable Required APIs
**⚠️ Critical Step:** You must enable these APIs for the dashboard to work.

1. Go to "APIs & Services" → "Library" in the left sidebar
2. Search for and enable each of these APIs:

**Required APIs:**
- **Google Analytics Reporting API** - Search "Analytics Reporting API" → Click → Enable
- **Google Analytics Data API** - Search "Analytics Data API" → Click → Enable  
- **Google OAuth2 API** - Search "Google+ API" → Click → Enable

**How to verify APIs are enabled:**
- Go to "APIs & Services" → "Enabled APIs"
- You should see all three APIs listed

## 🔑 Step 2: Create OAuth2 Credentials

### 2.1 Configure OAuth Consent Screen
1. Go to "APIs & Services" → "OAuth consent screen"
2. Choose "External" (unless you have Google Workspace)
3. Fill out required fields:
   - **App name:** `GA Dashboard`
   - **User support email:** Your email
   - **Developer contact:** Your email
4. Click "Save and Continue"
5. **Scopes:** Click "Save and Continue" (no changes needed)
6. **Test users:** Add your email address, click "Save and Continue"
7. Click "Back to Dashboard"

### 2.2 Create OAuth2 Client ID
1. Go to "APIs & Services" → "Credentials"
2. Click "Create Credentials" → "OAuth 2.0 Client IDs"
3. Application type: "Web application"
4. Name: `GA Dashboard Client`
5. **Authorized redirect URIs:** Add these URLs:
   ```
   http://localhost:3000/api/auth/callback/google
   https://yourdomain.com/api/auth/callback/google
   ```
   *Replace `yourdomain.com` with your actual domain when deploying*
6. Click "Create"
7. **⚠️ IMPORTANT:** Copy and save:
   - `Client ID` (ends with `.apps.googleusercontent.com`)
   - `Client Secret` (random string)

## 📊 Step 3: Get Your GA4 Property ID

### 3.1 Find Your Property ID
1. Go to [Google Analytics](https://analytics.google.com/)
2. Select your GA4 property (make sure it says "GA4" not "Universal Analytics")
3. Click "Admin" (gear icon) at the bottom left
4. In the "Property" column, click "Property Settings"
5. Copy the **Property ID** (format: `123456789`)

### 3.2 Verify Data Access
1. In GA4, go to "Reports" → "Realtime"
2. Verify you can see data (even if it's just your current visit)
3. If no data: Check that GA4 tracking is properly installed on your website

## 🔐 Step 4: Set Up Analytics Permissions

### 4.1 Grant Access to Your OAuth Client
1. In GA4, go to "Admin" → "Property Access Management"
2. Click "+" → "Add users"
3. Add your email address (the one you'll sign in with)
4. Role: "Viewer" (minimum required)
5. Click "Add"

### 4.2 Optional: Add Service Account (Advanced)
*Skip this unless you need server-to-server access*

## 🔧 Step 5: Configure Environment Variables

### 5.1 Create .env.local File
In your project root, create or edit `.env.local`:

```bash
# NextAuth Configuration
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=your-super-secret-random-string-here

# Google OAuth Credentials (from Step 2.2)
GOOGLE_CLIENT_ID=your-client-id.apps.googleusercontent.com
GOOGLE_CLIENT_SECRET=your-client-secret-from-step-2

# Google Analytics 4 (from Step 3.1)
GA4_PROPERTY_ID=123456789

# Optional: Additional Services
SENDGRID_API_KEY=your-sendgrid-key-for-email-reports
OPENAI_API_KEY=your-openai-key-for-chat-features
```

### 5.2 Generate NextAuth Secret
**Option 1:** Use online generator
- Go to https://generate-secret.vercel.app/32
- Copy the generated secret

**Option 2:** Use terminal
```bash
openssl rand -base64 32
```

### 5.3 Important Notes
- **Never commit `.env.local` to version control**
- **Keep your credentials secure**
- **Use different credentials for production**

## ✅ Step 6: Test Your Setup

### 6.1 Start the Dashboard
```bash
npm run dev
```

### 6.2 Test Authentication
1. Go to http://localhost:3000
2. Click "Sign in with Google"
3. You should be redirected to Google OAuth
4. Grant permissions for Analytics access
5. You should be redirected back to the dashboard

### 6.3 Verify Data Connection
1. After signing in, check the dashboard
2. If setup is correct: You'll see real GA4 data
3. If there's an issue: You'll see sample data with a blue notice

## 🐛 Troubleshooting

### Common Issues & Solutions

#### "403 Forbidden" or "Access Denied"
**Cause:** Insufficient permissions in GA4
**Solution:** 
- Verify you have Viewer access in GA4 Property Access Management
- Ensure you're using the correct GA4 property ID

#### "Invalid Client" Error
**Cause:** OAuth2 credentials misconfigured
**Solution:**
- Double-check `GOOGLE_CLIENT_ID` and `GOOGLE_CLIENT_SECRET`
- Verify redirect URIs in Google Cloud Console
- Ensure OAuth consent screen is published

#### "API Not Enabled" Error
**Cause:** Required APIs not enabled in Google Cloud
**Solution:**
- Re-check Step 1.2 and enable all required APIs
- Wait 2-3 minutes after enabling APIs

#### Dashboard Shows Sample Data
**Cause:** Can't connect to GA4 API
**Solution:**
- Check all environment variables are correct
- Verify GA4 property has data
- Check browser console for specific error messages

#### "Property ID Not Found"
**Cause:** Wrong GA4 property ID format
**Solution:**
- Ensure you're using GA4 (not Universal Analytics)
- Property ID should be numbers only: `123456789`
- Don't include "properties/" prefix in .env file

### Getting Help
1. Check browser console (F12) for error messages
2. Check terminal console for server errors
3. Verify all environment variables are set correctly
4. Test with a different Google account if needed

## 🚀 Step 7: Deploy to Production

### 7.1 Update Environment Variables
When deploying (Vercel, Netlify, etc.):
1. Add all environment variables to your hosting platform
2. Update `NEXTAUTH_URL` to your production domain
3. Add production redirect URI to Google Cloud Console

### 7.2 Production Checklist
- [ ] All environment variables configured
- [ ] OAuth consent screen published (not in testing mode)
- [ ] Production domain added to authorized redirect URIs
- [ ] GA4 property has sufficient data
- [ ] Test authentication flow in production

## 📈 Advanced Configuration

### Custom Analytics Dimensions
To track custom dimensions, modify `lib/analytics.ts`:
```typescript
// Add custom dimensions to your reports
dimensions: [
  { name: 'customEvent:category' },
  { name: 'customEvent:action' }
]
```

### Multiple GA4 Properties
To support multiple properties, you can:
1. Create multiple OAuth clients
2. Allow users to select property in the dashboard
3. Store property selection in user session

## 🎯 Next Steps

After successful setup:
1. **Explore Reports:** Navigate through different dashboard sections
2. **Test Chat Feature:** Ask natural language questions about your data
3. **Set Up Email Reports:** Configure automated reporting (requires SendGrid)
4. **Customize Dashboard:** Modify components to match your brand
5. **Add New Metrics:** Extend the analytics service with additional GA4 metrics

## 📚 Additional Resources

- [Google Analytics Data API Documentation](https://developers.google.com/analytics/devguides/reporting/data/v1)
- [Google Cloud Console](https://console.cloud.google.com/)
- [GA4 Property Setup Guide](https://support.google.com/analytics/answer/9304153)
- [OAuth 2.0 for Web Applications](https://developers.google.com/identity/protocols/oauth2/web-server)

---

**🎉 Congratulations!** Your Google Analytics 4 is now connected to your dashboard. You should see real data flowing in within minutes of completing the setup.

*Having issues? Check the troubleshooting section above or open an issue in the project repository.*