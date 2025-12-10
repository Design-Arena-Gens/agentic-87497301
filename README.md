# YouTube Upload Agent 🎬

An automated YouTube video uploader with AI-powered SEO optimization. Upload videos, automatically generate optimized titles, descriptions, tags, and hashtags, then publish directly to YouTube.

## Features ✨

- **Drag & Drop Upload**: Easy video file upload or URL input
- **AI-Powered SEO**: Automatically generates:
  - SEO-optimized titles (60-70 characters)
  - Keyword-rich descriptions
  - Relevant hashtags
  - Video tags
  - Thumbnail prompts
- **Category Support**: Tech, Vlog, Shorts, Gaming, Tutorial, Education, Entertainment, Music
- **Multi-Language**: Support for 10+ languages
- **Scheduling**: Optional scheduled publishing
- **Monetization Control**: Enable/disable monetization
- **YouTube Integration**: Direct upload to YouTube (requires setup)

## Quick Start 🚀

### 1. Install Dependencies

```bash
npm install
```

### 2. Set Up Environment Variables

Create a `.env.local` file:

```env
GOOGLE_CLIENT_ID=your_google_client_id
GOOGLE_CLIENT_SECRET=your_google_client_secret
OPENAI_API_KEY=your_openai_api_key
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=your_nextauth_secret
```

### 3. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## Deployment 🚀

```bash
vercel deploy --prod
```

Built with Next.js and YouTube Data API
