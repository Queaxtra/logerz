export const logLevels = {
  success: 1,
  info: 2,
  warn: 3,
  error: 4
};

export const defaultOptions = {
  enabled: true,
  showTime: true,
  logToFile: false,
  filePath: 'logerz.log',
  logLevel: 'info',
  jsonOutput: false,
  format: null,
  namespace: null,
  customLogs: {
    info: 'INFO',
    error: 'ERROR',
    warn: 'WARN',
    success: 'SUCCESS'
  },
  customColors: {
    info: 'yellow',
    error: 'red',
    warn: 'magenta',
    success: 'green'
  }
};
