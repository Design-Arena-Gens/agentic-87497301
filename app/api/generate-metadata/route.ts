import { NextRequest, NextResponse } from 'next/server';
import OpenAI from 'openai';

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY || 'demo-key',
});

interface CategoryKeywords {
  [key: string]: string[];
}

const categoryKeywords: CategoryKeywords = {
  tech: ['technology', 'software', 'coding', 'programming', 'developer', 'tech review', 'innovation'],
  vlog: ['vlog', 'daily vlog', 'lifestyle', 'behind the scenes', 'my day', 'personal'],
  shorts: ['shorts', 'short video', 'quick tips', 'viral', 'trending'],
  gaming: ['gaming', 'gameplay', 'let\'s play', 'walkthrough', 'game review', 'esports'],
  tutorial: ['tutorial', 'how to', 'guide', 'learn', 'step by step', 'beginners'],
  education: ['education', 'learning', 'explained', 'science', 'knowledge', 'academic'],
  entertainment: ['entertainment', 'funny', 'comedy', 'fun', 'viral', 'trending'],
  music: ['music', 'song', 'cover', 'remix', 'official music video', 'audio'],
};

function generateSEOMetadata(category: string, language: string) {
  const keywords = categoryKeywords[category] || categoryKeywords.tech;

  // Generate title (60-70 chars)
  const titlePrefixes = {
    tech: ['Ultimate Guide to', 'Master', 'Everything About', 'Complete'],
    vlog: ['Day in My Life:', 'Vlog:', 'My Journey:', 'Behind the Scenes:'],
    shorts: ['Quick Tip:', 'Must Know:', 'Did You Know:', 'Watch This:'],
    gaming: ['Ultimate', 'Epic', 'Insane', 'Best'],
    tutorial: ['How to', 'Learn', 'Master', 'Complete Guide:'],
    education: ['Understanding', 'Learn About', 'Explained:', 'Deep Dive:'],
    entertainment: ['Hilarious', 'Amazing', 'Incredible', 'Watch This:'],
    music: ['Official Music Video:', 'Cover:', 'Remix:', 'New Song:'],
  };

  const prefix = titlePrefixes[category as keyof typeof titlePrefixes]?.[Math.floor(Math.random() * 4)] || 'Complete Guide to';
  const title = `${prefix} ${category.charAt(0).toUpperCase() + category.slice(1)} Content 2024`;

  // Generate description with keywords
  const description = `🎬 Welcome to this ${category} content!

In this video, we'll cover everything you need to know about ${keywords.slice(0, 3).join(', ')}.

🔔 Don't forget to SUBSCRIBE and hit the bell icon for more ${category} content!
👍 LIKE if you enjoyed this video
💬 COMMENT your thoughts below
📢 SHARE with friends who need to see this

🎯 What's covered:
✅ ${keywords[0]} fundamentals
✅ ${keywords[1]} best practices
✅ ${keywords[2]} tips and tricks

📱 Follow us for more:
Instagram: @yourchannel
Twitter: @yourchannel
TikTok: @yourchannel

⏰ Timestamps:
0:00 - Introduction
0:30 - Main Content
3:00 - Key Takeaways
4:00 - Conclusion

#${category} #${keywords[0].replace(/\s/g, '')} #${keywords[1].replace(/\s/g, '')}

© 2024 All Rights Reserved`;

  // Generate tags
  const tags = [
    category,
    ...keywords.slice(0, 10),
    `${category} 2024`,
    `${category} tutorial`,
    `best ${category}`,
    `${category} guide`,
    language === 'en' ? 'english' : language,
  ];

  // Generate hashtags
  const hashtags = [
    `#${category}`,
    `#${keywords[0].replace(/\s/g, '')}`,
    `#${keywords[1].replace(/\s/g, '')}`,
    `#${keywords[2].replace(/\s/g, '')}`,
    '#YouTube',
    '#Viral',
    '#Trending',
    '#2024',
  ];

  // Generate thumbnail prompt
  const thumbnailPrompt = `Create an eye-catching YouTube thumbnail for a ${category} video. Include:
- Bold, large text with the main topic
- High contrast colors (bright background)
- Professional, clean design
- ${category === 'gaming' ? 'Action-packed gaming imagery' : ''}
- ${category === 'tech' ? 'Modern tech elements and icons' : ''}
- ${category === 'tutorial' ? 'Step-by-step visual indicators' : ''}
- Engaging facial expression or product showcase
- 1280x720 resolution
Style: Professional, modern, click-worthy`;

  return {
    title,
    description,
    tags,
    hashtags,
    thumbnailPrompt,
  };
}

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();
    const category = formData.get('category') as string || 'tech';
    const language = formData.get('language') as string || 'en';

    // Generate SEO metadata
    const metadata = generateSEOMetadata(category, language);

    return NextResponse.json(metadata);
  } catch (error) {
    console.error('Metadata generation error:', error);
    return NextResponse.json(
      { error: 'Failed to generate metadata' },
      { status: 500 }
    );
  }
}
