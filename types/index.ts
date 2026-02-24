export type InputType = 'text' | 'url' | 'youtube';

export type TransformationType =
  | 'twitter-thread'
  | 'linkedin-post'
  | 'newsletter-summary'
  | 'video-script'
  | 'blog-post'
  | 'email-sequence'
  | 'faq';

export type User = {
  id: string;
  email: string;
  name: string;
  image?: string;
  createdAt: Date;
  referralCode: string;
  referredBy?: string;
  isPro: boolean;
  proExpiresAt?: Date;
};

export type Transformation = {
  id: string;
  userId: string;
  inputType: InputType;
  inputContent: string;
  transformationType: TransformationType;
  outputContent: string;
  createdAt: Date;
};

export type Share = {
  id: string;
  transformationId: string;
  platform: 'twitter' | 'linkedin' | 'facebook';
  createdAt: Date;
};

export interface TransformationResult {
  id: string;
  outputContent: string;
  transformationType: TransformationType;
  createdAt: Date;
}

export interface DashboardStats {
  totalTransformations: number;
  totalShares: number;
  totalReferrals: number;
  transformationsThisMonth: number;
}

export interface TransformationInput {
  inputType: InputType;
  inputContent: string;
  transformationType: TransformationType;
}

export const TRANSFORMATION_LABELS: Record<TransformationType, string> = {
  'twitter-thread': 'Twitter Thread',
  'linkedin-post': 'LinkedIn Post',
  'newsletter-summary': 'Newsletter Summary',
  'video-script': 'Video Script',
  'blog-post': 'Blog Post',
  'email-sequence': 'Email Sequence',
  'faq': 'FAQ',
};

export const TRANSFORMATION_ICONS: Record<TransformationType, string> = {
  'twitter-thread': 'Twitter',
  'linkedin-post': 'Linkedin',
  'newsletter-summary': 'Mail',
  'video-script': 'Video',
  'blog-post': 'FileText',
  'email-sequence': 'Mail',
  'faq': 'HelpCircle',
};
