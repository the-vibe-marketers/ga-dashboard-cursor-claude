# 🔐 Setup Your Credentials

**Complete this file with your API keys and you're ready to go!**

This file guides you through getting and entering all the credentials needed for your Google Analytics dashboard. Once completed, your dashboard will have full functionality.

## 📋 Quick Checklist

- [ ] Google Cloud Console setup
- [ ] Google Analytics 4 Property ID  
- [ ] SendGrid account and API key
- [ ] OpenAI account and API key
- [ ] Environment file created

**Estimated time: 15-20 minutes**

---

## 🚀 Step 1: Google Cloud Console Setup

### What you need:
- Google account with access to your Google Analytics

### Instructions:
1. Go to: **https://console.cloud.google.com**
2. Sign in with your Google account
3. Click "Select a project" → "New Project"
4. Project name: `GA Dashboard`
5. Click "CREATE"

### Enable APIs:
1. Go to "APIs & Services" → "Library"
2. Search and enable these 3 APIs:
   - **Google Analytics Data API**
   - **Google Analytics Reporting API** 
   - **Google+ API**

### Create OAuth Credentials:
1. Go to "APIs & Services" → "Credentials"
2. Click "CREATE CREDENTIALS" → "OAuth 2.0 Client IDs"
3. If prompted, configure OAuth consent screen:
   - App name: `GA Dashboard`
   - Your email for support and developer contact
   - Save and continue through all steps
4. Create OAuth Client:
   - Application type: "Web application"
   - Name: `GA Dashboard Client`
   - Authorized redirect URIs: `http://localhost:3000/api/auth/callback/google`
   - Click "CREATE"

### ✅ Save These Values:
```
Google Client ID: _________________________.apps.googleusercontent.com
Google Client Secret: GOCSPX-_________________________
```

---

## 📊 Step 2: Google Analytics 4 Property ID

### Instructions:
1. Go to: **https://analytics.google.com**
2. Select your website's Analytics property
3. Click ⚙️ gear icon (Admin) in bottom left
4. Under "Property" column → "Property Details"
5. Copy the "PROPERTY ID" number

### ✅ Save This Value:
```
GA4 Property ID: _________________________
```

---

## 📧 Step 3: SendGrid Setup (For Email Reports)

### Create Account:
1. Go to: **https://sendgrid.com**
2. Click "Start for Free"
3. Create account and verify your email

### Verify Sender Email:
1. Go to Settings → Sender Authentication
2. Choose "Single Sender Verification"
3. Enter your details and verify the email you want to send reports from

### Create API Key:
1. Go to Settings → API Keys
2. Click "Create API Key"
3. Name: `GA Dashboard`
4. Permissions: "Full Access"
5. Click "Create & View"
6. **COPY THE KEY IMMEDIATELY** (shown only once)

### ✅ Save These Values:
```
SendGrid API Key: SG._________________________
From Email: _________________________
```

---

## 🤖 Step 4: OpenAI Setup (For Natural Language Chat)

### Create Account:
1. Go to: **https://platform.openai.com**
2. Sign up and verify your email
3. Add payment method (required, but usage is very cheap)
4. Set spending limit: $5 (will last months)

### Create API Key:
1. Go to: **https://platform.openai.com/api-keys**
2. Click "Create new secret key"
3. Name: `GA Dashboard`
4. **COPY THE KEY IMMEDIATELY** (shown only once)

### ✅ Save This Value:
```
OpenAI API Key: sk-_________________________
```

---

## 🔧 Step 5: Create Your Environment File

### Instructions:
1. In your project folder, create a file named: `.env.local`
2. Copy the template below and fill in your values
3. Save the file

### Environment File Template:
```env
# Google Analytics Configuration
GOOGLE_CLIENT_ID=paste_your_google_client_id_here
GOOGLE_CLIENT_SECRET=paste_your_google_client_secret_here
GA4_PROPERTY_ID=paste_your_property_id_here

# SendGrid Email Configuration  
SENDGRID_API_KEY=paste_your_sendgrid_api_key_here
SENDGRID_FROM_EMAIL=paste_your_verified_email_here

# OpenAI Configuration
OPENAI_API_KEY=paste_your_openai_api_key_here

# NextAuth Configuration
NEXTAUTH_SECRET=paste_random_secret_here
NEXTAUTH_URL=http://localhost:3000
```

### Generate NextAuth Secret:
- Go to: **https://generate-secret.vercel.app/32**
- Copy the generated secret and paste it above

---

## ✅ Final Checklist

Before running your dashboard, verify you have:

- [ ] ✅ **Google Client ID** - Ends with `.apps.googleusercontent.com`
- [ ] ✅ **Google Client Secret** - Starts with `GOCSPX-`
- [ ] ✅ **GA4 Property ID** - Numbers only (like `123456789`)
- [ ] ✅ **SendGrid API Key** - Starts with `SG.`
- [ ] ✅ **SendGrid From Email** - Email address you verified
- [ ] ✅ **OpenAI API Key** - Starts with `sk-`
- [ ] ✅ **NextAuth Secret** - Random 32-character string
- [ ] ✅ **`.env.local` file created** - In your project root folder

---

## 🚀 You're Ready!

**Once all credentials are filled in:**

1. Open terminal in your project folder
2. Run: `npm install`
3. Run: `npm run dev`
4. Open: **http://localhost:3000**
5. Sign in with Google and enjoy your dashboard!

---

## 🆘 Need Help?

**Common Issues:**

**❌ "API not enabled" error**
- Go back to Google Cloud Console → APIs & Services → Library
- Make sure all 3 APIs are enabled

**❌ "Invalid client" error**  
- Double-check your Google Client ID and Secret
- Verify the redirect URI is exactly: `http://localhost:3000/api/auth/callback/google`

**❌ "Property not found" error**
- Make sure you're using GA4 (not Universal Analytics)
- Verify the Property ID is numbers only

**❌ Email reports not working**
- Verify your SendGrid sender email
- Check that your SendGrid API key has full access permissions

**❌ Chat not responding**
- Verify your OpenAI API key is correct
- Check that you have billing set up on your OpenAI account

---

## 🎉 Success!

Once everything is working, you'll have:
- ✅ Real-time Google Analytics dashboard
- ✅ Natural language chat about your data
- ✅ Automated email report scheduling
- ✅ Beautiful, professional interface

**Enjoy your new analytics superpower!** 🚀