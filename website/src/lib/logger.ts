type LogLevel = 'info' | 'warn' | 'error'

interface LogEntry {
  level: LogLevel
  message: string
  data?: unknown
}

const isProd = import.meta.env.PROD

function formatEntry(entry: LogEntry): string {
  const prefix = `[${entry.level.toUpperCase()}]`
  return entry.data !== undefined
    ? `${prefix} ${entry.message} ${JSON.stringify(entry.data)}`
    : `${prefix} ${entry.message}`
}

export const logger = {
  info(message: string, data?: unknown): void {
    if (!isProd) {
      // eslint-disable-next-line no-console
      console.info(formatEntry({ level: 'info', message, data }))
    }
  },

  warn(message: string, data?: unknown): void {
    if (!isProd) {
      // eslint-disable-next-line no-console
      console.warn(formatEntry({ level: 'warn', message, data }))
    }
  },

  error(message: string, data?: unknown): void {
    // eslint-disable-next-line no-console
    console.error(formatEntry({ level: 'error', message, data }))
  },
}
