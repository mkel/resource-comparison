import type { ActivityCategory } from '@/types'

export const CATEGORY_COLORS: Record<ActivityCategory, string> = {
  llm_chat: '#6366f1',
  image_generation: '#8b5cf6',
  video_generation: '#a855f7',
  social_media: '#3b82f6',
  transport: '#ef4444',
  streaming: '#f59e0b',
  food: '#10b981',
  gaming: '#f97316',
}

export const CATEGORY_LABELS: Record<ActivityCategory, string> = {
  llm_chat: 'LLM Chat',
  image_generation: 'Image Generation',
  video_generation: 'Video Generation',
  social_media: 'Social Media',
  transport: 'Transport',
  streaming: 'Streaming',
  food: 'Food',
  gaming: 'Gaming',
}
