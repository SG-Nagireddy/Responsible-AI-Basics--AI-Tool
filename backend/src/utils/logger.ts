import { config } from '../config/environment';

enum LogLevel {
  ERROR = 'ERROR',
  WARN = 'WARN',
  INFO = 'INFO',
  DEBUG = 'DEBUG',
}

class Logger {
  private getTimestamp(): string {
    return new Date().toISOString();
  }

  private shouldLog(level: LogLevel): boolean {
    const levels = { ERROR: 0, WARN: 1, INFO: 2, DEBUG: 3 };
    const configLevel = (config.LOG_LEVEL || 'info').toUpperCase();
    return levels[level] <= (levels[configLevel as keyof typeof levels] || 2);
  }

  error(message: string, error?: any): void {
    if (this.shouldLog(LogLevel.ERROR)) {
      console.error(`[${this.getTimestamp()}] ${LogLevel.ERROR}: ${message}`, error);
    }
  }

  warn(message: string, data?: any): void {
    if (this.shouldLog(LogLevel.WARN)) {
      console.warn(`[${this.getTimestamp()}] ${LogLevel.WARN}: ${message}`, data);
    }
  }

  info(message: string, data?: any): void {
    if (this.shouldLog(LogLevel.INFO)) {
      console.log(`[${this.getTimestamp()}] ${LogLevel.INFO}: ${message}`, data);
    }
  }

  debug(message: string, data?: any): void {
    if (this.shouldLog(LogLevel.DEBUG)) {
      console.log(`[${this.getTimestamp()}] ${LogLevel.DEBUG}: ${message}`, data);
    }
  }
}

export const logger = new Logger();
export default logger;
