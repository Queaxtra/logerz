# logerz

A lightweight, powerful, and customizable logger for Node.js applications with zero dependencies.

Logerz allows you to create beautiful, informative, and structured logs for your projects. It's designed to be highly flexible, allowing you to tailor the logging output to your specific needs, from simple colored console messages to structured JSON logs for analysis.

## Features

- **Colored Console Output**: Differentiate log levels with customizable colors.
- **Namespaces**: Categorize logs from different parts of your application.
- **File Logging**: Save log output to a file for persistent storage.
- **Log Level Filtering**: Control the verbosity of logs (e.g., show only warnings and errors in production).
- **JSON Output**: Generate logs in a structured JSON format for easy parsing.
- **Custom Formatting**: Define your own log format using a simple template.
- **Enable/Disable Switch**: Globally turn logging on or off.
- **Zero Dependencies**: Lightweight and won't add bloat to your project.

## Installation

```bash
bun install logerz
# npm install logerz
# pnpm install logerz
# yarn add logerz
```

## Basic Usage

```javascript
import Logerz from 'logerz';

const log = new Logerz();

async function main() {
  await log.info('User logged in.');
  await log.warn('API response is slow.');
  await log.error('Failed to connect to database.');
  await log.success('Payment processed successfully.');
}

main();
```

## Configuration

Logerz is highly configurable. You can pass an options object to the constructor to customize its behavior.

```javascript
const log = new Logerz({
  // Master switch to enable/disable all logging
  enabled: true,

  // Display timestamp in logs
  showTime: true,

  // Categorize logs with a namespace
  namespace: 'API',

  // Save logs to a file
  logToFile: true,
  filePath: './logs/app.log',

  // Set the minimum log level to display (success, info, warn, error)
  logLevel: 'info',

  // Output logs in JSON format
  jsonOutput: false,

  // Define a custom log format string
  format: '[{namespace}] {level}: {message}',

  // Customize log level names
  customLogs: {
    info: 'INFO',
    error: 'CRITICAL'
  },

  // Customize log level colors (uses ANSI colors)
  customColors: {
    info: 'blue',
    error: 'red'
  }
});
```

### Example: Using Namespaces

```javascript
import Logerz from 'logerz';

const dbLog = new Logerz({ namespace: 'Database' });
const apiLog = new Logerz({ namespace: 'API' });

await dbLog.info('Connected to database.');
// Output: [Database] [15:30:00] [INFO] Connected to database.

await apiLog.warn('Request validation failed.');
// Output: [API] [15:30:01] [WARN] Request validation failed.
```

### Example: JSON Output

```javascript
import Logerz from 'logerz';

const jsonLog = new Logerz({ jsonOutput: true, namespace: 'Worker' });

await jsonLog.success('Job completed.');
// Output: {"level":"SUCCESS","timestamp":"15:31:00","message":"Job completed.","namespace":"Worker"}
```

## Contributing

Contributions are welcome! Please feel free to open an issue or submit a pull request on the [GitHub repository](https://github.com/Queaxtra/logerz). You can contact me via [Telegram](https://t.me/queaxtra) or by email at `fatih@etik.com`.

## License

This project is licensed under the MIT License. See the [LICENSE](LICENSE) file for details.
