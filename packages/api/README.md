# @roamai/api

API client and type definitions for VoyageAI backend integration.

## Features

- Type-safe API client using axios
- Request/response interceptors
- Error handling
- Support for all HTTP methods

## Usage

```typescript
import { createApiClient } from '@roamai/api'

const client = createApiClient({
  baseURL: 'https://api.example.com',
  timeout: 30000,
})

// GET request
const response = await client.get('/trips')
if (response.success) {
  console.log(response.data)
} else {
  console.error(response.error?.message)
}

// POST request
const created = await client.post('/trips', {
  name: 'Europe',
  destination: 'Paris',
})

// PUT request
const updated = await client.put('/trips/1', {
  name: 'Europe 2024',
})

// DELETE request
const deleted = await client.delete('/trips/1')
```

## Configuration

```typescript
interface ApiConfig {
  baseURL: string
  timeout?: number // milliseconds, default 30000
  headers?: Record<string, string>
}
```

## Response Format

All methods return an `ApiResponse<T>`:

```typescript
interface ApiResponse<T> {
  success: boolean
  data?: T
  error?: {
    message: string
    code: string
  }
}
```

## Building

```bash
pnpm --filter @roamai/api build
```

## Development

Watch mode:

```bash
pnpm --filter @roamai/api dev
```

Type checking:

```bash
pnpm --filter @roamai/api type-check
```
