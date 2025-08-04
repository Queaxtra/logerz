import { defaultOptions } from './config/constants.js';
import { log } from './core/logger.js';

/**
 * @typedef {'black'|'red'|'green'|'yellow'|'blue'|'magenta'|'cyan'|'white'} Color
 */

/**
 * @typedef {object} CustomLogOptions
 * @property {string} [info] - The label for info logs. Defaults to 'INFO'.
 * @property {string} [error] - The label for error logs. Defaults to 'ERROR'.
 * @property {string} [warn] - The label for warning logs. Defaults to 'WARN'.
 * @property {string} [success] - The label for success logs. Defaults to 'SUCCESS'.
 */

/**
 * @typedef {object} CustomColorOptions
 * @property {Color} [info] - The color for info logs. Defaults to 'yellow'.
 * @property {Color} [error] - The color for error logs. Defaults to 'red'.
 * @property {Color} [warn] - The color for warning logs. Defaults to 'magenta'.
 * @property {Color} [success] - The color for success logs. Defaults to 'green'.
 */

/**
 * @typedef {object} LogerzOptions
 * @property {boolean} [enabled=true] - Globally enable or disable the logger.
 * @property {boolean} [showTime=true] - Show a timestamp in the logs.
 * @property {boolean} [logToFile=false] - Enable or disable logging to a file.
 * @property {string} [filePath='logerz.log'] - Path to the log file.
 * @property {'success'|'info'|'warn'|'error'} [logLevel='info'] - The minimum level of logs to display.
 * @property {boolean} [jsonOutput=false] - Output logs in a structured JSON format.
 * @property {string | null} [format=null] - A custom format template (e.g., '{level} - {message}').
 * @property {string | null} [namespace=null] - A namespace to categorize logs.
 * @property {CustomLogOptions} [customLogs] - Customize the text for log level labels.
 * @property {CustomColorOptions} [customColors] - Customize the color for each log level.
 */

/**
 * A lightweight, powerful, and customizable logger.
 */
class Logerz {
  /**
   * Creates a new Logerz instance.
   * @param {LogerzOptions} [options={}] - Configuration options for the logger instance.
   */
  constructor(options = {}) {
    this.options = {
      ...defaultOptions,
      ...options,
      customLogs: { ...defaultOptions.customLogs, ...options.customLogs },
      customColors: { ...defaultOptions.customColors, ...options.customColors }
    };
  }

  /**
   * Logs an informational message.
   * @param {string} message - The message to log.
   * @returns {Promise<void>}
   */
  async info(message) {
    await log('info', message, this.options);
  }

  /**
   * Logs an error message.
   * @param {string} message - The message to log.
   * @returns {Promise<void>}
   */
  async error(message) {
    await log('error', message, this.options);
  }

  /**
   * Logs a warning message.
   * @param {string} message - The message to log.
   * @returns {Promise<void>}
   */
  async warn(message) {
    await log('warn', message, this.options);
  }

  /**
   * Logs a success message.
   * @param {string} message - The message to log.
   * @returns {Promise<void>}
   */
  async success(message) {
    await log('success', message, this.options);
  }
}

export default Logerz;
