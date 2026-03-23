const CATEGORY_COLORS: Record<string, string> = {
  llm_chat: '#f472b6',
  image_generation: '#8b5cf6',
  video_generation: '#a855f7',
  social_consumption: '#3b82f6',
  social_upload: '#0ea5e9',
  transport: '#ef4444',
  streaming: '#f59e0b',
  food: '#10b981',
  gaming: '#f97316',
}

const CATEGORY_LABELS: Record<string, string> = {
  llm_chat: 'LLM Chat',
  image_generation: 'Image Generation',
  video_generation: 'Video Generation',
  social_consumption: 'Social Media (Consumption)',
  social_upload: 'Social Media (Upload)',
  transport: 'Transport',
  streaming: 'Streaming',
  food: 'Food',
  gaming: 'Gaming',
}

const FALLBACK_COLOR = '#94a3b8'

function toTitleCase(snake: string): string {
  return snake
    .split('_')
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(' ')
}

export function getCategoryColor(category: string): string {
  return CATEGORY_COLORS[category] ?? FALLBACK_COLOR
}

export function getCategoryLabel(category: string): string {
  return CATEGORY_LABELS[category] ?? toTitleCase(category)
}
