# 🚀 Quick Start Guide

Get BirdNote's waitlist website running in under 2 minutes!

## Step 1: Install Dependencies

Open your terminal in the `birdnote-waitlist` folder and run:

```bash
npm install
```

This will install all required packages:
- Next.js 14 (React framework)
- Framer Motion (animations)
- Tailwind CSS (styling)
- Lucide React (icons)
- TypeScript

## Step 2: Run Development Server

```bash
npm run dev
```

Your website will be available at: **http://localhost:3000**

## Step 3: View the Website

Open your browser and navigate to `http://localhost:3000`

You should see:
- ✅ Animated hero section with gradient text
- ✅ Email signup form
- ✅ Performance metrics showcase
- ✅ 9 feature cards with icons
- ✅ Smooth animations on scroll

## 🎨 What You Get

### **Hero Section**
- Large animated heading with gradient text
- Email waitlist signup form
- Feature badges (Alt+Q, Auto-saves, Smart tagging)
- Floating background animations
- Stats display (10k+ notes, 5ms capture, 100% privacy)

### **Showcase Section**
- Performance metrics in cards
- Demo video placeholder
- Native speed, Lightweight, Smart detection stats

### **Features Grid**
- 9 detailed feature cards
- Icon animations on hover
- Gradient backgrounds for each feature
- Smooth scroll animations

### **Footer**
- Brand section
- Social media links (GitHub, Twitter, Email)
- Copyright info

## 🎬 Next Steps

### Customize Content

1. **Update Text** - Edit components in `/components` folder
2. **Change Colors** - Modify `app/globals.css` and `tailwind.config.ts`
3. **Add Backend** - Connect form to your email service (see README)

### Connect Waitlist Form

Replace the simulated API in `components/WaitlistForm.tsx`:

```typescript
// Replace this:
setTimeout(() => {
  setStatus("success");
}, 1500);

// With your actual API:
const response = await fetch('/api/waitlist', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ email }),
});
```

### Deploy to Vercel

1. Push code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Import your repository
4. Deploy (takes ~2 minutes)

## 🐛 Troubleshooting

### "Port 3000 already in use"
```bash
npm run dev -- -p 3001
```

### Dependencies won't install
```bash
npm cache clean --force
npm install
```

### Build errors
```bash
rm -rf .next
npm run build
```

## 📚 Learn More

- See `README.md` for full documentation
- Check component files for code examples
- Visit [nextjs.org](https://nextjs.org) for Next.js docs

---

**Ready to launch? Run `npm run build` then `npm start`** 🚀
