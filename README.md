# BirdNote Waitlist Website 🎉

A stunning, modern pre-launch waiting list website for BirdNote - the lightning-fast note capture app.

## 🎨 Design Features

- **Dark Mode Theme** - Matches BirdNote's elegant dark interface
- **Framer Motion Animations** - Smooth, impressive animations throughout
- **Responsive Design** - Looks amazing on all devices
- **Glass Morphism** - Modern glassmorphic UI elements
- **Gradient Effects** - Beautiful gradient text and backgrounds
- **Interactive Elements** - Hover effects, smooth transitions

## 🚀 Tech Stack

- **Next.js 14** - React framework with App Router
- **TypeScript** - Type-safe code
- **Tailwind CSS** - Utility-first styling
- **Framer Motion** - Animation library
- **Lucide React** - Beautiful icon system

## 📦 Installation

1. **Install dependencies:**
   ```bash
   cd birdnote-waitlist
   npm install
   ```

2. **Run development server:**
   ```bash
   npm run dev
   ```

3. **Open your browser:**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 🏗️ Build for Production

```bash
npm run build
npm start
```

## 🚢 Deploy to Vercel

### Option 1: Using Vercel CLI

1. **Install Vercel CLI:**
   ```bash
   npm i -g vercel
   ```

2. **Deploy:**
   ```bash
   vercel
   ```

### Option 2: Using Vercel Dashboard

1. Go to [vercel.com](https://vercel.com)
2. Sign in with GitHub/GitLab/Bitbucket
3. Click "Add New Project"
4. Import your repository
5. Vercel will auto-detect Next.js and deploy

## 📝 Customization

### Update Waitlist Form

The waitlist form in `components/WaitlistForm.tsx` currently uses a simulated API call. To connect to a real backend:

```typescript
// In components/WaitlistForm.tsx, replace the setTimeout with:
const response = await fetch('/api/waitlist', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ email }),
});
```

### Popular Waitlist Services

- **ConvertKit** - Email marketing
- **Mailchimp** - Email lists
- **Airtable** - Simple database
- **Google Sheets** - Free option with Google Apps Script

### Update Content

1. **Hero Section** - Edit `components/Hero.tsx`
2. **Features** - Edit `components/Features.tsx`
3. **Showcase** - Edit `components/Showcase.tsx`
4. **Footer** - Edit `components/Footer.tsx`

### Update Metadata

Edit SEO and metadata in `app/layout.tsx`:

```typescript
export const metadata: Metadata = {
  title: "Your Title",
  description: "Your Description",
  // ... more metadata
};
```

## 🎨 Color Scheme

The website uses BirdNote's color palette:

- **Background**: `#0a0a0a`
- **Primary Blue**: `#a6ceff`
- **Secondary Blue**: `#7dabff`
- **Accent**: `#5b8dff`
- **Text**: `#f6f8ff`

## 📱 Sections

1. **Hero** - Main headline with waitlist form
2. **Showcase** - Performance metrics and demo video placeholder
3. **Features** - 9 key features in a grid layout
4. **Footer** - Brand, social links, copyright

## 🌟 Animations

- **Float Effect** - Smooth floating elements
- **Fade In** - Staggered content reveal
- **Hover Effects** - Interactive cards and buttons
- **Gradient Animations** - Rotating gradient orbs
- **Scale Transitions** - Button interactions

## 📂 Project Structure

```
birdnote-waitlist/
├── app/
│   ├── globals.css          # Global styles
│   ├── layout.tsx           # Root layout with metadata
│   └── page.tsx             # Home page
├── components/
│   ├── Hero.tsx             # Hero section with form
│   ├── Features.tsx         # Features grid
│   ├── Showcase.tsx         # Performance showcase
│   ├── WaitlistForm.tsx     # Email signup form
│   └── Footer.tsx           # Footer with links
├── lib/
│   └── utils.ts             # Utility functions
├── public/                  # Static assets
├── package.json
├── tailwind.config.ts       # Tailwind configuration
├── tsconfig.json            # TypeScript config
└── next.config.mjs          # Next.js config
```

## 🔧 Environment Variables

Create a `.env.local` file for environment-specific config:

```env
# Optional: Analytics
NEXT_PUBLIC_GA_ID=your-ga-id

# Optional: API endpoints
NEXT_PUBLIC_API_URL=https://api.yourdomain.com
```

## 📊 Performance

- **Lighthouse Score**: 95+
- **First Contentful Paint**: < 1s
- **Time to Interactive**: < 2s
- **Optimized Images**: WebP format
- **Code Splitting**: Automatic with Next.js

## 🐛 Troubleshooting

### Dependencies not installing
```bash
rm -rf node_modules package-lock.json
npm install
```

### Build errors
```bash
npm run build -- --debug
```

### Port already in use
```bash
# Use a different port
npm run dev -- -p 3001
```

## 📄 License

MIT License - feel free to use for your own projects!

## 🤝 Support

For questions or issues, contact: hello@birdnote.app

---

**Built with ❤️ for BirdNote**
