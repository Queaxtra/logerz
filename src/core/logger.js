import fs from 'fs';
import path from 'path';
import colors from '../utils/colors.js';
import { getTime } from '../utils/time.js';
import { logLevels } from '../config/constants.js';

async function file(filePath, logData, jsonOutput) {
  const fileDir = path.dirname(filePath);

  if (!fs.existsSync(fileDir)) {
    fs.mkdirSync(fileDir, { recursive: true });
  }

  const namespaceString = logData.namespace ? `[${logData.namespace}] ` : '';
  const logForFile = jsonOutput ? JSON.stringify(logData) + '\n' : `${namespaceString}[${logData.timestamp}] [${logData.level}] ${logData.message}\n`;
  await fs.promises.appendFile(filePath, logForFile);
}

function format(logData, options) {
  if (options.jsonOutput) {
    return JSON.stringify(logData);
  }

  if (options.format) {
    const timeString = options.showTime ? logData.timestamp : '';
    const namespaceString = logData.namespace || '';
    return options.format.replace('{time}', timeString).replace('{level}', logData.level).replace('{message}', logData.message).replace('{namespace}', namespaceString);
  }

  const timeString = options.showTime ? `[${logData.timestamp}] ` : '';
  const namespaceString = logData.namespace ? `[${logData.namespace}] ` : '';
  const colorName = options.customColors[logData.level.toLowerCase()] || 'white';
  const color = colors.fg[colorName] || '';
  const resetColor = color ? colors.reset : '';

  return `${color}${namespaceString}${timeString}[${logData.level}]${resetColor} ${logData.message}`;
}

export async function log(level, message, options) {
  if (!options.enabled || logLevels[level] < logLevels[options.logLevel]) {
    return;
  }

  const logData = {
    level: options.customLogs[level] || level.toUpperCase(),
    timestamp: getTime(),
    message: message,
    namespace: options.namespace
  };

  if (options.logToFile) {
    await file(options.filePath, logData, options.jsonOutput);
  }

  const consoleOutput = format(logData, options);
  console.log(consoleOutput);
}
