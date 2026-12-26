export type ProfileId = 'firebase' | 'aistudio' | 'openai' | 'xai' | 'deepseek';

export interface SkillItem {
  name: string;
  detail: string;
}

export interface ProjectItem {
  name: string;
  description: string;
  tag: string;
}

export interface ProjectHighlight {
  title: string;
  subtitle: string;
  prompt: string;
  tags: string[];
}

export interface DeveloperProfile {
  id: ProfileId;
  route: `/${ProfileId}`;
  pageTitle: string;
  shortName: string;
  roleTitle: string;
  cardSummary: string;
  heroSummary: string;
  platformLabel: 'Console' | 'Studio' | 'Platform';
  platformUrl: string;
  badge: string;
  focus: string[];
  skills: SkillItem[];
  projects?: ProjectItem[];
  highlight?: ProjectHighlight;
}

export const BRAND = {
  name: 'ANKAN BERA',
  organization: 'ANKAN CORPORATION',
  email: 'imankrishna@gmail.com',
  tagline: 'Build. Explore. Innovate.',
  homeTitle: 'ANKAN BERA - Developer Profiles',
  heroSubtitle: 'ANKAN CORPORATION - AI Developer',
  heroDescription:
    'I build AI Apps with Firebase, Google AI Studio, OpenAI, xAI and DeepSeek.',
  footer: '© 2026 ANKAN CORPORATION - ANKAN BERA',
} as const;

export const PROFILES: DeveloperProfile[] = [
  {
    id: 'firebase',
    route: '/firebase',
    pageTitle: 'ANKAN BERA - Firebase Developer',
    shortName: 'Firebase',
    roleTitle: 'Firebase Developer',
    cardSummary: 'Full-stack cloud backends with Auth, Firestore, Hosting & Functions.',
    heroSummary:
      'Building fast, secure, real-time web and mobile backends powered by Google Firebase infrastructure.',
    platformLabel: 'Console',
    platformUrl: 'console.firebase.google.com',
    badge: 'Private Console - No Public Profile Link',
    focus: ['Firebase Auth', 'Firestore', 'Hosting', 'Cloud Functions', 'Storage'],
    skills: [
      {
        name: 'Firebase Auth',
        detail: 'Secure sign-in flows, identity management, and role-based session control.',
      },
      {
        name: 'Firestore Database',
        detail: 'Real-time NoSQL data modeling, live listeners, and scalable security rules.',
      },
      {
        name: 'Hosting',
        detail: 'Global CDN deployment for single-page apps with SSL and instant rollbacks.',
      },
      {
        name: 'Analytics',
        detail: 'Event tracking, user funnel insights, and data-driven performance optimization.',
      },
    ],
    projects: [
      {
        name: 'BeraFall App',
        description: 'Cloud-connected application built with real-time Firebase sync and authentication.',
        tag: 'App',
      },
      {
        name: 'ANKAN Chat App',
        description: 'Live messaging platform powered by Firestore real-time streams and secure auth.',
        tag: 'Real-time',
      },
      {
        name: 'Portfolio Website',
        description: 'Fast, responsive developer showcase hosted with modern CI-friendly deployment.',
        tag: 'Web',
      },
    ],
  },
  {
    id: 'aistudio',
    route: '/aistudio',
    pageTitle: 'ANKAN BERA - Google AI Studio Developer',
    shortName: 'Google AI Studio',
    roleTitle: 'Google AI Studio Developer',
    cardSummary: 'Multimodal AI apps with Gemini API, Veo Video, Imagen & prompting.',
    heroSummary:
      'Designing next-generation multimodal experiences across text, code, image, and video generation with Google AI.',
    platformLabel: 'Studio',
    platformUrl: 'aistudio.google.com',
    badge: 'Private Studio - No Public Profile Link',
    focus: ['Gemini API', 'Veo Video', 'Imagen', 'Prompt Engineering'],
    skills: [
      {
        name: 'Gemini 2.0',
        detail: 'Multimodal reasoning, long-context understanding, and responsive agent workflows.',
      },
      {
        name: 'Veo',
        detail: 'High-fidelity cinematic video synthesis driven by structured visual prompts.',
      },
      {
        name: 'Imagen',
        detail: 'Photorealistic and stylized image generation tailored for creative AI apps.',
      },
      {
        name: 'Gemini API',
        detail: 'Production API integration with structured outputs, tool calling, and streaming.',
      },
    ],
    projects: [
      {
        name: 'Jarvis AI',
        description: 'Intelligent personal AI assistant engineered around conversational Gemini workflows.',
        tag: 'Assistant',
      },
      {
        name: 'BeraFall AI',
        description: 'AI-powered experience combining smart prompts with fast cloud delivery.',
        tag: 'Flagship',
      },
      {
        name: 'Image Generator',
        description: 'Creative visual studio powered by Imagen prompt tuning and style controls.',
        tag: 'Imagen',
      },
      {
        name: 'Video Generator',
        description: 'Text-to-video pipeline leveraging Veo for dynamic AI motion scenes.',
        tag: 'Veo',
      },
      {
        name: 'Code Assistant',
        description: 'Developer helper accelerating debugging, architecture, and code synthesis.',
        tag: 'Dev Tool',
      },
    ],
  },
  {
    id: 'openai',
    route: '/openai',
    pageTitle: 'ANKAN BERA - OpenAI Developer',
    shortName: 'OpenAI',
    roleTitle: 'OpenAI Developer',
    cardSummary: 'Intelligent software using GPT, Assistants API, DALL-E & Whisper.',
    heroSummary:
      'Shipping responsive conversational systems, creative tools, and semantic search powered by OpenAI APIs.',
    platformLabel: 'Platform',
    platformUrl: 'platform.openai.com',
    badge: 'Private Dashboard - No Public Profile Link',
    focus: ['GPT', 'Assistants API', 'DALL-E', 'Whisper'],
    skills: [
      {
        name: 'GPT Models',
        detail: 'Precision prompt design and model selection for reasoning, writing, and coding.',
      },
      {
        name: 'Assistants API',
        detail: 'Stateful AI agents with persistent threads, tools, and custom instructions.',
      },
      {
        name: 'Chat Completions',
        detail: 'Low-latency streaming responses, JSON mode outputs, and robust error handling.',
      },
      {
        name: 'Embeddings',
        detail: 'Vector representations for semantic search, retrieval, and smart memory.',
      },
    ],
    projects: [
      {
        name: 'BeraFall GPT App',
        description: 'Flagship GPT-integrated application focused on fast, intuitive AI workflows.',
        tag: 'GPT',
      },
      {
        name: 'AI Chatbot',
        description: 'Context-aware conversational bot with streaming replies and clean UX.',
        tag: 'Chat',
      },
      {
        name: 'AI Writer',
        description: 'Structured drafting and editing companion tailored for clarity and tone.',
        tag: 'Productivity',
      },
      {
        name: 'Code Helper',
        description: 'Smart coding assistant for refactoring, explanations, and rapid prototyping.',
        tag: 'Dev Tool',
      },
    ],
  },
  {
    id: 'xai',
    route: '/xai',
    pageTitle: 'ANKAN BERA - xAI Developer',
    shortName: 'xAI',
    roleTitle: 'xAI Developer',
    cardSummary: 'Real-time intelligence & visuals with Grok API, Imagine, Code & Aurora.',
    heroSummary:
      'Exploring real-time AI capabilities, cinematic video generation, and rapid coding workflows inside the xAI ecosystem.',
    platformLabel: 'Console',
    platformUrl: 'console.x.ai',
    badge: 'Private Console - No Public Profile Link',
    focus: ['Grok API', 'Grok Imagine Video', 'Grok Code', 'Aurora'],
    skills: [
      {
        name: 'Grok API',
        detail: 'High-speed API integration for dynamic reasoning and conversational applications.',
      },
      {
        name: 'Grok Imagine',
        detail: 'Visual concept generation and kinetic AI video prompting with dramatic style.',
      },
      {
        name: 'Grok Code',
        detail: 'Rapid code drafting, troubleshooting, and technical problem solving.',
      },
      {
        name: 'Real-time AI',
        detail: 'Live information workflows built for responsive, up-to-the-minute insights.',
      },
    ],
    highlight: {
      title: 'Mars Crystal Rocket Video',
      subtitle: 'Featured Grok Imagine Video Concept',
      prompt: 'A glowing crystal-powered rocket launching from Mars',
      tags: ['Grok Imagine Video', 'Sci-Fi Cinema', 'Aurora', 'Prompt Showcase'],
    },
  },
  {
    id: 'deepseek',
    route: '/deepseek',
    pageTitle: 'ANKAN BERA - DeepSeek Developer',
    shortName: 'DeepSeek',
    roleTitle: 'DeepSeek Developer',
    cardSummary: 'Deep reasoning & coding apps with DeepSeek Chat, Reasoner & Coder.',
    heroSummary:
      'Building efficient, analytical AI solutions centered around step-by-step reasoning and high-accuracy code generation.',
    platformLabel: 'Platform',
    platformUrl: 'platform.deepseek.com',
    badge: 'Private Dashboard - No Public Profile Link',
    focus: ['DeepSeek Chat', 'Reasoner', 'Coder', 'Reasoning Models'],
    skills: [
      {
        name: 'DeepSeek Chat',
        detail: 'Fast, cost-effective conversational intelligence for everyday AI experiences.',
      },
      {
        name: 'DeepSeek Reasoner',
        detail: 'Multi-step analytical reasoning for math, logic, and complex planning tasks.',
      },
      {
        name: 'DeepSeek Coder',
        detail: 'Specialized code generation, architecture review, and algorithm debugging.',
      },
      {
        name: 'API Integration',
        detail: 'Clean REST integration with streaming tokens, retries, and typed wrappers.',
      },
    ],
    projects: [
      {
        name: 'DeepSeek Chat App',
        description: 'Sleek chat interface tuned for fast, high-clarity DeepSeek conversations.',
        tag: 'Chat',
      },
      {
        name: 'Code Helper',
        description: 'Focused programming assistant built on DeepSeek Coder capabilities.',
        tag: 'Coder',
      },
      {
        name: 'Reasoning Assistant',
        description: 'Step-by-step problem solver showcasing structured DeepSeek Reasoner outputs.',
        tag: 'Reasoning',
      },
    ],
  },
];

export const PROFILE_BY_ID: Record<ProfileId, DeveloperProfile> = PROFILES.reduce(
  (acc, profile) => {
    acc[profile.id] = profile;
    return acc;
  },
  {} as Record<ProfileId, DeveloperProfile>
);
