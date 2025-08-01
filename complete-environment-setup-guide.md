# Complete Environment Setup Guide for Google Analytics Dashboard

*This guide assumes you have NO previous coding experience. Follow each step carefully.*

## What You'll Need Before Starting

### Required Accounts (All Free to Start)
- [ ] Google account (Gmail)
- [ ] Computer with internet connection
- [ ] 2-3 hours of setup time

### What We're Building
A professional Google Analytics dashboard that:
- Shows website traffic in beautiful charts
- Lets you ask questions in plain English ("How much traffic yesterday?")
- Emails reports automatically
- Works on phones and computers

## Step 1: Check Your Computer

### System Requirements
**Windows Users:**
- Windows 10 or newer
- At least 4GB RAM (8GB better)
- 5GB free storage space

**Mac Users:**
- macOS 10.15 or newer
- At least 4GB RAM (8GB better)
- 5GB free storage space

**How to Check:**
- **Windows**: Right-click "This PC" → Properties
- **Mac**: Apple menu → About This Mac

✅ **Checkpoint**: Your computer meets the requirements above

## Step 2: Install Required Software

### Install Node.js (Required for Building)

**What is Node.js?** Think of it as the engine that powers modern websites.

1. Go to: https://nodejs.org
2. Click the **green button** that says "LTS" (Long Term Support)
3. Download will start automatically
4. **Windows**: Run the downloaded .msi file, click "Next" through everything
5. **Mac**: Run the downloaded .pkg file, click "Continue" through everything

**Test if it worked:**
1. **Windows**: Press Windows key + R, type `cmd`, press Enter
2. **Mac**: Press Cmd + Space, type "Terminal", press Enter
3. Type: `node --version`
4. You should see something like `v18.17.0`

✅ **Checkpoint**: Node.js version shows up

### Install Git (Required for Code Management)

**What is Git?** Think of it as "save versions" for your code.

**Windows:**
1. Go to: https://git-scm.com/downloads
2. Click "Download for Windows"
3. Run the downloaded file
4. Click "Next" through all options (defaults are fine)

**Mac:**
1. Open Terminal (Cmd + Space, type "Terminal")
2. Type: `git --version`
3. If not installed, macOS will prompt you to install Xcode tools - click "Install"

**Test if it worked:**
1. Open Terminal/Command Prompt again
2. Type: `git --version`
3. You should see something like `git version 2.39.0`

✅ **Checkpoint**: Git version shows up

## Step 3: Install Cursor IDE

### What is Cursor?
Cursor is like Microsoft Word, but for writing code. It has AI built-in that helps you build websites.

### Download Cursor
1. Go to: https://cursor.sh
2. Click the **big download button** for your system
3. Wait for download to complete

### Install Cursor

**Windows:**
1. Find the downloaded `.exe` file (usually in Downloads folder)
2. Double-click it
3. If Windows shows security warning, click "More info" → "Run anyway"
4. Follow installation wizard (click "Next" on everything)
5. Launch Cursor from Desktop or Start Menu

**Mac:**
1. Find the downloaded `.dmg` file (usually in Downloads folder)
2. Double-click to open it
3. Drag the Cursor icon to the Applications folder
4. Open Applications folder and double-click Cursor
5. If Mac shows security warning, go to System Preferences → Security & Privacy → click "Open Anyway"

### First Time Setup
1. Cursor will open and ask you to sign up
2. Click "Sign up" and use your email
3. Choose the **Free plan** (perfect for this project)
4. Skip importing settings (we'll set up fresh)

✅ **Checkpoint**: Cursor opens and you can see the welcome screen

## Step 3.5: Set Up Claude Code Integration (Optional but Recommended)

### What is Claude Code?
Claude Code is an AI assistant that works in your terminal and integrates with Cursor. It's like having an expert developer helping you build your project step-by-step. This is what made the original project possible in just 2-3 hours!

### Install Claude Code CLI

**Why use Claude Code with Cursor?**
- **Faster development**: AI understands your entire project context
- **Better code quality**: Follows best practices automatically  
- **Guided building**: Step-by-step assistance for complex features
- **Error fixing**: Helps debug issues as they arise

### Installation Steps

1. **Open Terminal in Cursor**
   - In Cursor, press `Ctrl+`` (backtick) or go to Terminal → New Terminal
   - Make sure you're in your project folder (`ga-dashboard`)

2. **Install Claude Code CLI**
   ```bash
   # Install globally so you can use it anywhere
   npm install -g @anthropic/claude-3-cli
   ```
   
   **Alternative method if npm doesn't work:**
   ```bash
   # Download directly from Anthropic
   curl -fsSL https://claude.ai/cli/install.sh | sh
   ```

3. **Verify Installation**
   ```bash
   # Check if Claude Code is installed
   claude --version
   ```
   You should see a version number like `1.2.3`

### Set Up Claude Code Authentication

1. **Get Claude API Access**
   - Go to: https://console.anthropic.com
   - Sign up or log in with your email
   - Go to "API Keys" section
   - Click "Create Key"
   - Name it: `GA Dashboard Development`
   - **Copy the API key** (starts with `sk-ant-`)

2. **Configure Claude Code**
   ```bash
   # Set up your API key
   claude auth login
   ```
   - Paste your API key when prompted
   - Press Enter to confirm

3. **Test Claude Code**
   ```bash
   # Test that it's working
   claude chat "Hello, can you help me build a Google Analytics dashboard?"
   ```
   You should get a helpful response from Claude!

### Set Up Claude Code + Cursor Integration

1. **Create Claude Code Configuration**
   In your project folder, create a file called `claude.json`:
   ```json
   {
     "project_context": "Google Analytics Dashboard with Next.js, TypeScript, and Tailwind CSS",
     "preferred_style": "TypeScript with functional components",
     "framework": "Next.js 14 with App Router",
     "ui_library": "Tailwind CSS with Recharts for charts",
     "apis": ["Google Analytics 4", "SendGrid", "OpenAI"],
     "development_approach": "AI-assisted development with best practices"
   }
   ```

2. **Test Integration**
   - In Cursor, open the terminal
   - Type: `claude chat "I'm ready to start building the dashboard, what should I do first?"`
   - Claude should give you specific next steps!

### Simple Claude Code Workflow

**Instead of manually coding everything, you can now:**

1. **Start with Claude Code:**
   ```bash
   claude chat "Create a Next.js project structure for a Google Analytics dashboard"
   ```

2. **Get specific help:**
   ```bash
   claude chat "Write the authentication code for Google Analytics OAuth2"
   ```

3. **Debug issues:**
   ```bash
   claude chat "I'm getting this error: [paste error here]. How do I fix it?"
   ```

4. **Generate components:**
   ```bash
   claude chat "Create a React component for displaying analytics metrics cards"
   ```

### Alternative: Use Claude Code Through Cursor AI

**If CLI installation doesn't work**, you can still get Claude-like help:

1. **In Cursor, press `Ctrl+L` or `Cmd+L`**
2. **Reference the Claude prompts document**: Copy prompts from `ga-dashboard-claude-prompts.md`
3. **Paste them into Cursor's AI chat**
4. **Cursor's AI will provide similar guidance**

### Benefits of Using Claude Code

**With Claude Code, your development becomes:**
- ✅ **Guided**: Step-by-step instructions for each feature
- ✅ **Contextual**: AI remembers your project structure and choices
- ✅ **Educational**: Learn best practices as you build
- ✅ **Efficient**: Skip the trial-and-error of learning new APIs
- ✅ **Error-free**: AI catches common mistakes before they happen

### Verification Steps

✅ **Claude Code Setup Complete When:**
- `claude --version` shows a version number
- `claude chat "hello"` gets a response from Claude
- You have API key configured
- `claude.json` file exists in your project

**Don't worry if Claude Code setup doesn't work perfectly** - you can still build the entire project using just Cursor's built-in AI with the prompts provided in the other documents!

✅ **Checkpoint**: Claude Code is installed and responding, OR you're comfortable using Cursor's AI instead

## Step 4: Set Up Google Analytics API

### Why Do We Need This?
Your dashboard needs permission to read your Google Analytics data. Think of this as giving your dashboard a "key" to your analytics.

### Step 4.1: Create Google Cloud Project

1. Go to: https://console.cloud.google.com
2. Sign in with your Google account
3. You'll see a page that might look confusing - that's normal!
4. Look for a dropdown at the top that says "Select a project"
5. Click it, then click "NEW PROJECT"
6. Project name: Type `GA Dashboard`
7. Click "CREATE"
8. Wait 1-2 minutes for project to be created

✅ **Checkpoint**: You see "GA Dashboard" in the project dropdown

### Step 4.2: Enable Google Analytics API

1. In the left menu, click "APIs & Services" → "Library"
2. In the search box, type: `Google Analytics Data API`
3. Click on the result that matches exactly
4. Click the blue "ENABLE" button
5. Wait for it to enable (about 30 seconds)

Repeat for these APIs:
- Search: `Google Analytics Reporting API` → Enable
- Search: `Google People API` → Enable

✅ **Checkpoint**: All three APIs show "API enabled" status

### Step 4.3: Create Credentials

1. Go to "APIs & Services" → "Credentials"
2. Click "CREATE CREDENTIALS" → "OAuth 2.0 Client IDs"
3. You might see a warning about consent screen - click "CONFIGURE CONSENT SCREEN"

**Configure Consent Screen:**
1. Choose "External" → Click "CREATE"
2. App name: `GA Dashboard`
3. User support email: Your email address
4. Developer contact information: Your email address
5. Click "SAVE AND CONTINUE"
6. Skip "Scopes" screen → Click "SAVE AND CONTINUE"
7. Skip "Test users" screen → Click "SAVE AND CONTINUE"
8. Click "BACK TO DASHBOARD"

**Create OAuth Credentials:**
1. Click "CREATE CREDENTIALS" → "OAuth 2.0 Client IDs"
2. Application type: "Web application"
3. Name: `GA Dashboard Client`
4. Under "Authorized redirect URIs", click "ADD URI"
5. Type exactly: `http://localhost:3000/api/auth/callback`
6. Click "CREATE"

**IMPORTANT - Save Your Credentials:**
You'll see a popup with:
- Client ID (looks like: 123456789-abc123.apps.googleusercontent.com)
- Client Secret (looks like: GOCSPX-AbC123...)

**Write these down somewhere safe!** You'll need them later.

✅ **Checkpoint**: You have Client ID and Client Secret saved

### Step 4.4: Get Your Google Analytics Property ID

1. Go to: https://analytics.google.com
2. Sign in with the same Google account
3. Select your website's Analytics property
4. Click the ⚙️ gear icon (Admin) in the bottom left
5. Under "Property" column, click "Property Details"
6. You'll see "PROPERTY ID" - it's a number like `123456789`
7. **Write this number down!**

✅ **Checkpoint**: You have your Property ID number saved

## Step 5: Set Up SendGrid (Email Service)

### Why SendGrid?
This lets your dashboard send email reports automatically. It's free for up to 100 emails per day.

### Create SendGrid Account
1. Go to: https://sendgrid.com
2. Click "Start for Free"
3. Fill out the form:
   - First/Last name
   - Email address (use a real one!)
   - Password
   - Company: You can put "Personal" or your business name
4. Click "Create Account"
5. Check your email and click the verification link

### Verify Your Email Address
1. Log into SendGrid dashboard
2. Go to Settings → Sender Authentication
3. Click "Get Started" under "Authenticate Your Domain"
4. Choose "Single Sender Verification" (easier option)
5. Fill out the form with your information
6. **From Email**: Use the email you want reports sent from
7. Click "Create"
8. Check your email and verify

### Create API Key
1. In SendGrid, go to Settings → API Keys
2. Click "Create API Key"
3. Name: `GA Dashboard`
4. Permissions: Choose "Full Access"
5. Click "Create & View"
6. **COPY THE API KEY** - it starts with `SG.`
7. **IMPORTANT**: This is shown only once! Save it somewhere safe.

✅ **Checkpoint**: You have SendGrid API key saved and sender email verified

## Step 6: Set Up OpenAI (AI Chat Feature)

### Why OpenAI?
This powers the feature where you can ask questions like "How much traffic did I get yesterday?" in plain English.

### Create OpenAI Account
1. Go to: https://platform.openai.com
2. Click "Sign up"
3. Create account with email and password
4. Verify your email address
5. You might need to verify your phone number

### Add Payment Method (Required)
**Don't worry - you'll only pay for what you use, and it's very cheap!**
1. Go to: https://platform.openai.com/account/billing
2. Click "Add payment method"
3. Add your credit/debit card
4. Set a spending limit: $5 (this will last months for testing)

### Create API Key
1. Go to: https://platform.openai.com/api-keys
2. Click "Create new secret key"
3. Name: `GA Dashboard`
4. Click "Create secret key"
5. **COPY THE API KEY** - it starts with `sk-`
6. **IMPORTANT**: Save this somewhere safe - shown only once!

✅ **Checkpoint**: You have OpenAI API key saved and billing set up

## Step 7: Set Up Your Development Environment

### Create Project Folder
1. Open Cursor (the app you installed earlier)
2. Click "File" → "Open Folder"
3. Navigate to your Desktop
4. Click "New Folder" and name it: `ga-dashboard`
5. Select this folder and click "Open"

### Create Environment File
This file stores all your API keys securely.

1. In Cursor, right-click in the file explorer (left side)
2. Click "New File"
3. Name it: `.env.local`
4. Double-click to open it
5. Copy and paste this template:

```
# Google Analytics
GOOGLE_CLIENT_ID=paste_your_client_id_here
GOOGLE_CLIENT_SECRET=paste_your_client_secret_here
GA4_PROPERTY_ID=paste_your_property_id_here
GOOGLE_REDIRECT_URI=http://localhost:3000/api/auth/callback

# SendGrid
SENDGRID_API_KEY=paste_your_sendgrid_key_here
SENDGRID_FROM_EMAIL=your_verified_email_here

# OpenAI
OPENAI_API_KEY=paste_your_openai_key_here

# App Configuration
NEXTAUTH_SECRET=your_random_secret_here
NEXTAUTH_URL=http://localhost:3000
```

6. Replace each `paste_your_xxx_here` with the actual values you saved earlier
7. For `NEXTAUTH_SECRET`, you can use: https://generate-secret.vercel.app/32
8. Save the file (Ctrl+S or Cmd+S)

### Create Cursor Rules File
This tells Cursor how to write code for your project.

1. Right-click in file explorer → "New File"
2. Name it: `.cursorrules`
3. Copy and paste this:

```
# Google Analytics Dashboard Development Rules

## Technology Stack
- Use Next.js 14+ with App Router
- TypeScript for type safety
- Tailwind CSS for styling
- Recharts for charts and graphs
- React Hook Form for forms

## Code Style
- Write clean, readable code
- Use descriptive variable names
- Add comments for complex logic
- Handle errors gracefully
- Show loading states for data fetching

## File Organization
- Components go in /components folder
- API routes go in /app/api folder
- Utilities go in /lib folder
- Keep files organized and named clearly

## Best Practices
- Make the interface mobile-friendly
- Follow accessibility guidelines
- Use proper TypeScript types
- Test that features work before moving on
- Keep the UI clean and professional
```

4. Save the file

✅ **Checkpoint**: You have both `.env.local` and `.cursorrules` files created with your information

## Step 8: Test Everything Works

### Test Cursor AI
1. In Cursor, press `Ctrl+L` (Windows) or `Cmd+L` (Mac)
2. This opens the AI chat
3. Type: "Hello, can you help me build a dashboard?"
4. Press Enter
5. You should get a helpful response from the AI

### Test Terminal
1. In Cursor, press `Ctrl+`` (backtick) or go to Terminal → New Terminal
2. Type: `node --version`
3. You should see a version number like `v18.17.0`
4. Type: `npm --version`
5. You should see a version number like `9.6.7`

### Verify Your API Keys Format
Check your `.env.local` file has the right format:
- Google Client ID: Should end with `.apps.googleusercontent.com`
- Google Client Secret: Should start with `GOCSPX-`
- GA4 Property ID: Should be just numbers like `123456789`
- SendGrid API Key: Should start with `SG.`
- OpenAI API Key: Should start with `sk-`

✅ **Checkpoint**: All tests pass and API keys look correct

## Step 9: You're Ready to Build! 

### What You've Accomplished
🎉 **Congratulations!** You've successfully:
- ✅ Installed all required software
- ✅ Set up Google Analytics API access
- ✅ Configured SendGrid for email reports
- ✅ Set up OpenAI for natural language features
- ✅ Created your development environment
- ✅ Configured Cursor with your project rules

### Next Steps
You're now ready to use the other documents:
1. **Start with**: `ga-dashboard-build-guide.md` - Follow the 22-step process
2. **Use**: `ga-dashboard-claude-prompts.md` - Copy these prompts into Cursor
3. **Reference**: Other documents as needed for specific features

### Time Estimate
- **Manual coding**: 10-16 hours
- **With Cursor AI**: 2-3 hours (like in the video!)

### Getting Help
If you get stuck:
1. Check the troubleshooting guide (next document)
2. Ask Cursor AI for help with specific errors
3. Google the exact error message you see

**You're all set to build an amazing analytics dashboard!** 🚀

---

*Keep this document handy - you might need to reference your API keys or setup steps later.*