export interface ServiceDetailData {
  overview: string
  delivery: string
  howItWorks: string[]
  benefits: string[]
  faqs: { question: string; answer: string }[]
}

export const serviceDetails: Record<string, ServiceDetailData> = {
  "full-stack-development": {
    overview: "I build scalable, modern web applications using cutting-edge technologies. From concept to deployment, I create full-stack solutions that deliver exceptional user experiences and robust functionality.",
    delivery: "Typical delivery timelines range from 6 to 12 weeks depending on scope and integration requirements.",
    howItWorks: [
      "Requirement analysis and planning",
      "Architecture design and technology selection",
      "Frontend development with React/Next.js",
      "Backend API development with Node.js",
      "Database design and integration",
      "Testing, optimization, and deployment",
      "Maintenance and support"
    ],
    benefits: [
      "Scalable and maintainable codebase",
      "Modern, responsive user interfaces",
      "Secure and performant backend systems",
      "Cross-platform compatibility",
      "SEO-optimized and accessible",
      "Ongoing support and updates"
    ],
    faqs: [
      {
        question: "What technologies do you use?",
        answer: "I primarily work with React, Next.js, Node.js, TypeScript, and various databases including PostgreSQL and MongoDB."
      },
      {
        question: "Do you provide ongoing maintenance?",
        answer: "Yes, I offer maintenance packages to keep your application updated, secure, and performing optimally."
      }
    ]
  },
  "ui-ux-design": {
    overview: "I craft intuitive and beautiful user interfaces that balance aesthetics with functionality. Every design decision is made with the user experience at the forefront.",
    delivery: "Design projects are typically completed in 3 to 6 weeks depending on the scope and feedback cycles.",
    howItWorks: [
      "User research and analysis",
      "Wireframing and prototyping",
      "Visual design and branding",
      "Interactive prototyping",
      "User testing and iteration",
      "Design system creation",
      "Handoff to development"
    ],
    benefits: [
      "User-centered design approach",
      "Consistent and scalable design systems",
      "Improved user satisfaction and engagement",
      "Faster development with clear specifications",
      "Accessibility and usability compliance",
      "Brand consistency across platforms"
    ],
    faqs: [
      {
        question: "Do you work with existing design systems?",
        answer: "Yes, I can work with your existing brand guidelines and design systems or create new ones from scratch."
      },
      {
        question: "What tools do you use for design?",
        answer: "I primarily use Figma for design and prototyping, along with Adobe Creative Suite for additional assets."
      }
    ]
  },
  "app-website-visuals": {
    overview: "I create stunning visual identities for digital products that make brands unforgettable. From app icons to website graphics, I ensure every visual element serves your brand's story.",
    delivery: "Visual identity and asset packages typically complete in 2 to 4 weeks.",
    howItWorks: [
      "Brand analysis and strategy",
      "Visual concept development",
      "Asset creation and design",
      "Mockup and presentation preparation",
      "Brand guideline documentation",
      "Final asset delivery and revisions"
    ],
    benefits: [
      "Professional, on-brand visual assets",
      "Consistent brand identity across platforms",
      "High-quality, scalable graphics",
      "Optimized for digital and print use",
      "Comprehensive brand guidelines",
      "Versatile asset formats"
    ],
    faqs: [
      {
        question: "What file formats do you provide?",
        answer: "I provide assets in various formats including PNG, SVG, PDF, and native design files for easy editing."
      },
      {
        question: "Can you work with existing brand assets?",
        answer: "Absolutely, I can refresh and expand your existing brand assets while maintaining consistency."
      }
    ]
  },
  "promo-videos-motion": {
    overview: "I produce cinematic promotional videos and motion graphics that tell your story and captivate your audience. From concept to final cut, I bring your vision to life.",
    delivery: "Typical projects complete in 4 to 8 weeks depending on complexity and revisions.",
    howItWorks: [
      "Concept development and storyboarding",
      "Script writing and voiceover recording",
      "Video production and filming",
      "Motion graphics and animation",
      "Editing, color grading, and sound design",
      "Review, revisions, and final delivery"
    ],
    benefits: [
      "Professional, high-quality video content",
      "Engaging storytelling that resonates",
      "Versatile formats for different platforms",
      "Optimized for social media and web",
      "Branded and on-message content",
      "Measurable impact on engagement"
    ],
    faqs: [
      {
        question: "Do you provide voiceover services?",
        answer: "Yes, I can arrange professional voiceover recording or work with your preferred voice talent."
      },
      {
        question: "What video formats do you deliver?",
        answer: "I deliver videos in multiple formats optimized for web, social media, and various devices."
      }
    ]
  },
  "instagram-growth": {
    overview: "Accelerate your Instagram growth with targeted, authentic engagement strategies. I help creators and businesses build meaningful connections and expand their reach on the platform.",
    delivery: "Initial progress is visible within 4 to 8 weeks. Ongoing campaigns typically run monthly for sustained growth.",
    howItWorks: [
      "Account and audience analysis",
      "Content audit and optimization",
      "Hashtag and caption strategy",
      "Targeted engagement campaigns",
      "Performance tracking and reporting",
      "Ongoing adjustment and scaling"
    ],
    benefits: [
      "Increased followers and engagement",
      "Higher content visibility and reach",
      "Improved audience quality",
      "Better post performance insights",
      "Safe, platform-friendly growth",
      "Stronger brand presence"
    ],
    faqs: [
      {
        question: "How quickly will I see growth?",
        answer: "Most clients see organic improvement within the first month, with stronger momentum in the second month."
      },
      {
        question: "Are these services safe for my account?",
        answer: "Yes. The focus is on responsible growth strategies that align with platform guidelines."
      },
      {
        question: "Can you work with business and creator accounts?",
        answer: "Yes, I support both business profiles and creator accounts across industries."
      }
    ]
  },
  "tiktok-growth": {
    overview: "Boost your TikTok presence with trend-aware strategies and authentic engagement. I help creators build visibility and retention across the TikTok feed.",
    delivery: "Early visibility changes appear within 3 to 6 weeks. Best results come from sustained work over multiple content cycles.",
    howItWorks: [
      "Trend and algorithm analysis",
      "Video optimization and content planning",
      "Hashtag and timing strategy",
      "Engagement and community actions",
      "Performance monitoring and refinement",
      "Ongoing growth optimization"
    ],
    benefits: [
      "Increased followers and views",
      "Improved content discoverability",
      "More authentic engagement",
      "Optimized watch time and retention",
      "Data-driven creative direction",
      "Stronger audience growth"
    ],
    faqs: [
      {
        question: "Do you handle content creation?",
        answer: "I primarily provide strategy and optimization; content creation can be added if needed."
      },
      {
        question: "Can this help me go viral?",
        answer: "The service focuses on improving visibility and engagement, which increases the chance of content hitting algorithmic momentum."
      }
    ]
  },
  "youtube-growth": {
    overview: "Grow your YouTube channel with strategic optimization and audience-building best practices. I help creators strengthen search visibility, watch time, and subscriber growth.",
    delivery: "YouTube growth is gradual. Expect consistent improvements over 2 to 3 months as the channel gains traction.",
    howItWorks: [
      "Channel review and audience assessment",
      "SEO and keyword optimization",
      "Thumbnail and title recommendations",
      "Content consistency planning",
      "Retention and engagement strategies",
      "Analytics monitoring and iteration"
    ],
    benefits: [
      "Higher subscriber growth",
      "Better search and recommendation visibility",
      "Improved viewer retention",
      "Stronger channel authority",
      "More usable audience data",
      "Clearer content direction"
    ],
    faqs: [
      {
        question: "Will this improve my watch time?",
        answer: "Yes. The strategy emphasizes retention and content structure to help viewers stay engaged longer."
      },
      {
        question: "Do I need a large existing catalog?",
        answer: "No. I work with both new and established channels to improve visibility and growth."
      }
    ]
  },
  "facebook-growth": {
    overview: "Expand your Facebook reach through audience-focused content and community engagement. I help pages grow followers, reactions, shares, and meaningful interactions.",
    delivery: "Most clients see growth within 4 to 6 weeks. Performance improves further with ongoing activity and optimization.",
    howItWorks: [
      "Page analysis and audience definition",
      "Content scheduling and optimization",
      "Community engagement tactics",
      "Post promotion and reach enhancement",
      "Group and page strategy",
      "Reporting and adjustment"
    ],
    benefits: [
      "More page followers and post reactions",
      "Higher organic reach",
      "Stronger community interaction",
      "Better page credibility",
      "Improved content performance",
      "Actionable insights"
    ],
    faqs: [
      {
        question: "Can you support Facebook groups?",
        answer: "Yes, I can help optimize groups and pages for better engagement."
      },
      {
        question: "Is paid advertising included?",
        answer: "Organic growth is the main focus; paid ads are available as an optional add-on."
      }
    ]
  },
  "twitter-growth": {
    overview: "Build your Twitter/X presence with optimized content and engagement strategy. I help accounts increase followers, replies, retweets, and overall visibility.",
    delivery: "Results are typically visible within 4 to 8 weeks as consistent engagement patterns are established.",
    howItWorks: [
      "Profile review and positioning",
      "Tweet strategy and messaging",
      "Engagement and networking",
      "Hashtag and trend participation",
      "Thread and content planning",
      "Analytics tracking and refinement"
    ],
    benefits: [
      "More followers and impressions",
      "Higher engagement rates",
      "Improved visibility in conversations",
      "Stronger thought leadership",
      "Better audience quality",
      "Clearer brand voice"
    ],
    faqs: [
      {
        question: "How often should I post?",
        answer: "Consistent activity is important. I recommend a steady schedule of quality tweets combined with active engagement."
      },
      {
        question: "Will this help with Twitter Spaces?",
        answer: "Yes, I can include guidance for audio events and broader conversational engagement."
      }
    ]
  },
  "spotify-growth": {
    overview: "Increase your Spotify visibility through playlist promotion and audience growth strategies. I help artists build streams and playlist traction in a way that supports long-term discovery.",
    delivery: "Playlist and stream growth typically unfolds over 4 to 8 weeks, with the strongest results from regular release support.",
    howItWorks: [
      "Artist profile and metadata optimization",
      "Playlist pitching and discovery strategy",
      "Release timing and promotion planning",
      "Cross-platform audience support",
      "Analytics monitoring",
      "Ongoing playlist and growth refinement"
    ],
    benefits: [
      "More streams and listeners",
      "Improved playlist placement",
      "Better follower growth",
      "Higher track discoverability",
      "Stronger release performance",
      "Data-backed growth direction"
    ],
    faqs: [
      {
        question: "Do you guarantee placements?",
        answer: "I provide high-quality outreach and strategy, but placements depend on track fit and curator interest."
      },
      {
        question: "Will this work for all genres?",
        answer: "Yes, I work with artists across genres and tailor the strategy to the music style."
      }
    ]
  },
  "apple-music-growth": {
    overview: "Boost your Apple Music presence with streamlined playlist and profile optimization. I help artists increase streams, followers, and playlist opportunities on Apple Music.",
    delivery: "You can expect performance improvements within 4 to 6 weeks, especially around release campaigns.",
    howItWorks: [
      "Apple Music artist profile setup",
      "Metadata and artwork optimization",
      "Editorial and playlist outreach",
      "Release and promotion coordination",
      "Cross-platform visibility",
      "Ongoing analytics review"
    ],
    benefits: [
      "More streams and followers",
      "Greater playlist visibility",
      "Better search discoverability",
      "Improved recommendation performance",
      "Stronger artist profile credibility",
      "Integrated platform strategy"
    ],
    faqs: [
      {
        question: "Do you need Apple Music for Artists access?",
        answer: "Yes, access is helpful for profile optimization and reporting, but I can guide you through setup."
      },
      {
        question: "How is Apple Music different from Spotify?",
        answer: "Apple Music relies more on editorial and curated playlists, so the approach is tailored accordingly."
      }
    ]
  },
  "soundcloud-growth": {
    overview: "Grow your SoundCloud audience with community-driven listening strategies and track-level optimization. I help independent artists build meaningful engagement on SoundCloud.",
    delivery: "Early traction is visible within 3 to 6 weeks, especially when paired with release and repost campaigns.",
    howItWorks: [
      "Profile and track metadata optimization",
      "Community and repost engagement",
      "Collaboration and playlist placement",
      "Track promotion strategy",
      "Analytics review",
      "Ongoing discoverability improvement"
    ],
    benefits: [
      "More plays and followers",
      "Better repost and share performance",
      "Stronger fan engagement",
      "Improved track discoverability",
      "Higher profile credibility",
      "Direct audience connection"
    ],
    faqs: [
      {
        question: "Is SoundCloud still relevant?",
        answer: "Yes. SoundCloud remains a strong platform for independent artists and emerging music communities."
      },
      {
        question: "Do you optimize for SoundCloud promotional tools?",
        answer: "Yes, I can help with SoundCloud Repost and promotional strategies where available."
      }
    ]
  }
}

export const contactInfo = {
  phone: "+27 50 024 1799",
  email: "burdolar@gmail.com",
  instagram: "@drakeoftlm_",
  linkedin: "https://linkedin.com/in/zama-shange-344166298"
}