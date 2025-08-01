# Beginner's Troubleshooting & Getting Started Guide

*When things don't work as expected - your problem-solving companion*

## Before You Panic: Common "Is This Normal?" Questions

### ❓ "I see lots of scary-looking text in the terminal"
**This is NORMAL!** Terminals show lots of information. Look for:
- ✅ **GREEN text** = Good news
- ⚠️ **YELLOW text** = Warnings (usually okay)
- ❌ **RED text** = Errors (need to fix these)

### ❓ "Cursor is asking me to sign up for a paid plan"
**Free plan is fine!** Click "Continue with Free" or "Maybe Later" - you don't need paid features for this project.

### ❓ "I don't see the same screens as the guide"
**Websites change!** Look for similar buttons or text. API dashboards especially change their layout frequently.

### ❓ "It's asking for billing/credit card for free services"
**Some services require a card even for free tiers** (like OpenAI). They won't charge unless you exceed free limits, which is unlikely during development.

## Installation Problems & Solutions

### Problem: "Windows can't run this file" or "App can't be opened"

**Windows Solutions:**
1. Right-click the installer → "Run as administrator"
2. If still blocked: Right-click → Properties → Check "Unblock" → Apply → Try again
3. Windows Defender blocking: Go to Windows Security → Virus & threat protection → Allow through firewall

**Mac Solutions:**
1. Go to System Preferences → Security & Privacy
2. Click "Open Anyway" for the blocked app
3. If that doesn't work: Open Terminal and type: `sudo spctl --master-disable` (re-enable later with `sudo spctl --master-enable`)

### Problem: "Command not found" when testing Node.js or Git

**Solution - Path Issues:**
1. **Restart your computer** (fixes 80% of path issues)
2. Close and reopen Terminal/Command Prompt
3. **Windows**: Add to PATH manually:
   - Search "Environment Variables" in Start menu
   - Edit System Environment Variables → Environment Variables
   - Find "Path" in System Variables → Edit → Add Node.js location (usually `C:\Program Files\nodejs`)
4. **Mac**: Try: `echo 'export PATH="/usr/local/bin:$PATH"' >> ~/.zshrc && source ~/.zshrc`

### Problem: Cursor won't start or crashes immediately

**Solutions:**
1. **Check system requirements** - Cursor needs decent hardware
2. **Disable antivirus temporarily** during installation
3. **Clear Cursor cache**:
   - Windows: Delete `%APPDATA%\Cursor` folder
   - Mac: Delete `~/Library/Application Support/Cursor` folder
4. **Run in compatibility mode** (Windows): Right-click Cursor → Properties → Compatibility → Windows 10

## Google Cloud Console Problems

### Problem: "This app isn't verified" warning

**This is NORMAL for development!** 
1. Click "Advanced" or "Go to [your app] (unsafe)"
2. This warning appears because you're the only user - it's safe to proceed
3. In production, you'd verify the app, but not needed for personal use

### Problem: "APIs & Services" menu not showing

**Solutions:**
1. Make sure you've **selected your project** (dropdown at top)
2. **Refresh the page** - Google Cloud can be slow
3. **Wait 5-10 minutes** after creating project - services need time to initialize
4. Try **incognito/private browsing mode**

### Problem: OAuth consent screen asking for verification

**For development, you can skip verification:**
1. In Consent Screen settings, you'll see "Publishing status: Testing"
2. **Leave it in Testing mode** - this allows up to 100 test users
3. Add your own email to test users if prompted
4. You only need verification if you plan to publish publicly

### Problem: "Access blocked" when testing authentication

**Solutions:**
1. **Check redirect URI exactly matches**: `http://localhost:3000/api/auth/callback`
2. **Make sure your app is running** on port 3000 when testing
3. **Add yourself as a test user** in OAuth consent screen
4. **Try a different browser** or incognito mode

## SendGrid Problems

### Problem: Email verification not arriving

**Solutions:**
1. **Check spam folder** (very common!)
2. **Wait 10-15 minutes** - sometimes delayed
3. **Try a different email address** (some corporate emails block SendGrid)
4. **Check email address spelling** in SendGrid dashboard

### Problem: "Sender Identity verification failed"

**Solutions:**
1. **Use a real email you control** - can't use fake/temporary emails
2. **Make sure email details match** your actual information
3. **Try using Gmail or another major provider** - some smaller providers have issues
4. **Contact SendGrid support** if using business email that should work

### Problem: API key not working in testing

**Common mistakes:**
1. **API key doesn't start with `SG.`** - you might have copied wrong thing
2. **Extra spaces** when copying - paste into notepad first to check
3. **Using the wrong permissions** - make sure you selected "Full Access"
4. **API key expired** - they don't expire automatically, but check SendGrid dashboard

## OpenAI Problems

### Problem: "You exceeded your current quota"

**Solutions:**
1. **Add billing method** - required even for free usage
2. **Set usage limits** to prevent unexpected charges (start with $5)
3. **Check usage dashboard** - you might have used free credits
4. **Wait until next month** if you hit monthly limits

### Problem: API key not working

**Common mistakes:**
1. **API key doesn't start with `sk-`** - you copied the wrong thing
2. **Spaces in the key** - common when copy/pasting
3. **Old API key format** - OpenAI changed formats, create a new one
4. **Organization vs personal account** - make sure you're using the right account

## Environment Setup Problems

### Problem: `.env.local` file not working

**Solutions:**
1. **Check file name** - must be exactly `.env.local` (note the dot at start)
2. **No spaces around equals signs**: `API_KEY=value` not `API_KEY = value`
3. **No quotes needed** around values (unless they contain spaces)
4. **File must be in project root** - same level as your other files
5. **Restart your development server** after changing .env files

### Problem: "Module not found" errors

**This usually means:**
1. **You're in wrong folder** - make sure terminal is in your project folder
2. **Haven't installed dependencies yet** - you'll do this in the build steps
3. **Typo in import statement** - check spelling

## First Build Problems

### Problem: "Port 3000 is already in use"

**Solutions:**
1. **Something else is using port 3000** - close other development servers
2. **Use different port**: `npm run dev -- --port 3001`
3. **Kill process using port**: 
   - Windows: `netstat -ano | findstr :3000` then `taskkill /PID [number] /F`
   - Mac: `lsof -ti:3000 | xargs kill -9`

### Problem: Build fails with "Permission denied"

**Solutions:**
1. **Run as administrator** (Windows) or with `sudo` (Mac/Linux)
2. **Check folder permissions** - make sure you can write to the project folder
3. **Antivirus blocking** - temporarily disable during build
4. **Close other programs** that might be using files

### Problem: "Network error" when fetching data

**Check these in order:**
1. **Internet connection working?**
2. **API keys correct in .env.local?**
3. **APIs enabled in Google Cloud?**
4. **Billing set up for OpenAI?**
5. **Firewall blocking requests?**

## "How Do I Know If It's Working?" Checkpoints

### ✅ Cursor Setup Complete When:
- Cursor opens without errors
- You can create files and folders
- AI chat responds when you press Ctrl+L/Cmd+L
- Terminal opens and shows your project folder

### ✅ APIs Setup Complete When:
- Google Cloud shows "API enabled" for all 3 APIs
- SendGrid shows verified sender email
- OpenAI shows billing method added
- All API keys saved in .env.local file

### ✅ Development Environment Ready When:
- `node --version` shows v18+
- `npm --version` shows 8+
- Project folder contains .env.local and .cursorrules
- No red errors when opening Cursor

### ✅ Ready to Start Building When:
- All above checkpoints pass
- You can open the project in Cursor without errors
- Terminal commands work
- No authentication errors when testing

## What to Do When You're Completely Stuck

### Step 1: Take a Break
Seriously! Step away for 15 minutes. Fresh eyes solve problems faster.

### Step 2: Check the Exact Error Message
1. **Take a screenshot** of the error
2. **Copy the exact text** - don't paraphrase
3. **Note what you did** right before the error

### Step 3: Google the Exact Error
1. Copy the error message
2. Add "fix" or "solution" to your search
3. Look for recent results (last 1-2 years)
4. Check Stack Overflow and GitHub issues

### Step 4: Ask for Help Systematically
When asking for help (forums, Discord, etc.):
1. **What you're trying to do**
2. **What you expected to happen**
3. **What actually happened** (include error message)
4. **What you've already tried**
5. **Your operating system** and software versions

### Step 5: Start Over (Last Resort)
Sometimes it's faster to start fresh:
1. **Keep your API keys saved somewhere**
2. **Delete the project folder**
3. **Follow the setup guide again**
4. Often works and takes less time than debugging

## Success Signs - You're Doing Great When:

### 🎉 You See These Good Signs:
- Green text in terminal (success messages)
- APIs showing "enabled" status
- Files saving without errors
- Cursor AI responding helpfully
- No red error messages

### 🚨 Don't Worry About These (Normal):
- Lots of text scrolling by during installations
- Yellow warning messages (usually okay)
- Services asking for optional information
- Some setup steps taking a few minutes

### 🆘 Stop and Fix These:
- Red error messages that stop progress
- "Permission denied" or "Access denied" errors
- Commands not found after installation
- Can't save files or create folders

## Remember: Every Developer Goes Through This!

**You're not alone!** Even experienced developers spend hours on setup problems. The difference is:
- They know it's normal
- They methodically work through solutions
- They don't give up after the first error

**You've got this!** 🚀 Once setup is complete, the actual building is much more fun and satisfying.

---

*Keep this guide open while you work - it's your troubleshooting companion throughout the project.*