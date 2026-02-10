# Vercel Deployment Instructions

## ✅ Vercel CLI Installed Successfully!

Version: 50.14.1

## 🚀 Deploy Your Textbook to Vercel

### Step 1: Login to Vercel

Run this command in your terminal:

```bash
vercel login
```

This will:
1. Open your browser
2. Ask you to login/signup to Vercel
3. Authenticate your CLI

### Step 2: Deploy

After logging in, run:

```bash
vercel
```

You'll be asked:
- **Set up and deploy?** → Press `Y`
- **Which scope?** → Select your account
- **Link to existing project?** → Press `N`
- **What's your project's name?** → `physical-ai-robotics-book` (or press Enter)
- **In which directory is your code located?** → Press Enter (current directory)
- **Want to override settings?** → Press `N`

### Step 3: Deploy to Production

After the preview deployment succeeds, deploy to production:

```bash
vercel --prod
```

### Step 4: Get Your URL

After deployment completes, you'll see:
```
✅ Production: https://physical-ai-robotics-book.vercel.app
```

## 🎉 That's It!

Your textbook is now live on Vercel!

## 📝 What Happens Next

- Every time you push to GitHub, Vercel will auto-deploy
- You can manage your project at: https://vercel.com/dashboard
- You can add a custom domain in Vercel settings

## 🔧 Useful Commands

```bash
vercel                  # Deploy preview
vercel --prod          # Deploy to production
vercel ls              # List deployments
vercel logs            # View logs
vercel domains         # Manage domains
vercel env             # Manage environment variables
```

## 🆘 Troubleshooting

### Login Issues
If `vercel login` doesn't work:
1. Go to https://vercel.com/login
2. Sign up/login manually
3. Try `vercel login` again

### Build Fails
1. Check logs: `vercel logs`
2. Test locally: `npm run build`
3. Check Node.js version: `node --version` (should be 18+)

### Need Help?
- Vercel Docs: https://vercel.com/docs
- Support: https://vercel.com/support

---

**Ready to deploy!** Run `vercel login` to start! 🚀
