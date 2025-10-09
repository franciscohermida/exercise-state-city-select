# State-City Select Exercise

A web application that demonstrates asynchronous data loading with a state-city selection interface. Built using Cloudflare Workers and Vue.js.

## Overview

This project showcases a common UI pattern where selecting a state dynamically loads and displays its corresponding cities. The application consists of:

- **Backend**: Cloudflare Worker API that provides state and city data
- **Frontend**: Vue.js application with reactive state-city selection
- **Custom Hook**: `useSelectAsyncData` composable for handling async data loading

## Features

- **Dynamic State Loading**: Fetches available states from the API
- **Cascading City Selection**: Cities load automatically when a state is selected
- **Loading States**: Visual feedback during data fetching
- **Reactive UI**: Built with Vue 3 Composition API
- **Simulated Delays**: 1-second delays to demonstrate loading behavior
- **TypeScript Support**: Full type safety on the backend

## API Endpoints

### GET /api/states
Returns a list of available states.

**Response:**
```json
{
  "states": ["California", "Texas", "New York", "Florida", "Illinois"]
}
```

### GET /api/cities?state={stateName}
Returns cities for the specified state.

**Parameters:**
- `state` (string): The name of the state

**Response:**
```json
{
  "cities": ["Los Angeles", "San Francisco", "San Diego", "Sacramento"]
}
```

## Project Structure

```
/
├── server/
│   └── main.ts          # Cloudflare Worker API
├── app/
│   └── index.html       # Vue.js frontend application
├── package.json         # Project dependencies and scripts
├── wrangler.jsonc       # Cloudflare Workers configuration
└── README.md           # This file
```

## Technology Stack

- **Runtime**: Cloudflare Workers
- **Backend Language**: TypeScript
- **Frontend Framework**: Vue.js 3
- **Build Tool**: Wrangler
- **Package Manager**: pnpm

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- pnpm package manager
- Wrangler CLI

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd exercise-state-city-select
```

2. Install dependencies:
```bash
pnpm install
```

3. Start the development server:
```bash
pnpm run dev
```

4. Open your browser and navigate to the provided URL (usually `http://localhost:8787`)

## Development

### Project Scripts

- `pnpm run dev` - Start the development server with hot reload

### Key Files

- `server/main.ts` - API implementation with state and city data
- `app/index.html` - Complete frontend application with Vue.js
- `wrangler.jsonc` - Cloudflare Workers configuration

### Architecture Highlights

#### Custom Composable: `useSelectAsyncData`

The application includes a custom Vue composable that handles async data loading with race condition prevention:

```typescript
function useSelectAsyncData(opts) {
  const selected = ref("");
  const data = ref(opts.initialDataValue);
  let id = Symbol();

  async function fetchData() {
    const runId = Symbol();
    id = runId;
    const newData = await opts.loadDataFunction();
    if (id === runId) {
      data.value = newData;
    }
  }

  // ... rest of implementation
}
```

This composable ensures that only the latest API call's result is used, preventing race conditions when users quickly change selections.

#### API Design

The backend uses a simple in-memory database with predefined state-city relationships:

```typescript
const db = {
  California: ["Los Angeles", "San Francisco", "San Diego", "Sacramento"],
  Texas: ["Houston", "Dallas", "Austin", "San Antonio"],
  "New York": ["New York City", "Buffalo", "Rochester", "Syracuse"],
  Florida: ["Miami", "Tampa", "Orlando", "Jacksonville"],
  Illinois: ["Chicago", "Aurora", "Rockford", "Joliet"],
};
```

## Deployment

Deploy to Cloudflare Workers using Wrangler:

```bash
wrangler deploy
```

The application will be available at your configured Cloudflare Workers domain.

## Browser Compatibility

- Modern browsers with ES2020+ support
- Vue.js 3 compatibility requirements

## License

ISC License - see package.json for details.

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## Acknowledgments

This exercise demonstrates common patterns in modern web development:
- Asynchronous data loading
- Race condition prevention
- Reactive UI patterns
- API design for cascading selections
