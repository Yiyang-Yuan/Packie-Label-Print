# CourierIT Label Printer

Automated label printing application for Packie.co.nz orders.

## Features

- Auto-polling for new orders from Packie.co.nz
- Automatic label printing to configured printer
- Offline support with local database caching
- Support for thermal printers (Zebra, Brother, etc.)
- Configurable settings and preferences
- Print history and logs

## Tech Stack

- **Framework**: Electron 28
- **UI**: Vue 3
- **Language**: TypeScript
- **Database**: SQLite (better-sqlite3)
- **Build**: Vite + electron-builder

## Development

### Prerequisites

- Node.js 18+ (20 LTS recommended)
- npm 10+

### Setup

```bash
# Install dependencies
npm install

# Run in development mode
npm run dev

# Build for production
npm run build:all

# Package for Windows
npm run package
```

### Project Structure

```
src/
├── main/          # Main process (backend logic)
├── renderer/      # Renderer process (UI)
├── common/        # Shared code and types
└── preload/       # Preload scripts (IPC bridge)
```

## Testing

Test credentials (courierit.net.nz):
- Username: `Lemke`
- Password: `Lemke1234`

## License

MIT © 2025 CourierIT
