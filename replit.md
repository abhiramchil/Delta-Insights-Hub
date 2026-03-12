# Delta Dashboard

## Overview

A Delta-branded internal dashboard with 3 teams, subteams with clickable links, API dropdowns, aggregate API statistics, and an AI assistant powered by OpenAI.

## Stack

- **Monorepo tool**: pnpm workspaces
- **Node.js version**: 24
- **Package manager**: pnpm
- **TypeScript version**: 5.9
- **Frontend**: React + Vite (artifacts/delta-dashboard)
- **API framework**: Express 5 (artifacts/api-server)
- **Database**: PostgreSQL + Drizzle ORM
- **Validation**: Zod (zod/v4), drizzle-zod
- **API codegen**: Orval (from OpenAPI spec)
- **AI**: OpenAI via Replit AI Integrations (gpt-5.2)
- **Animation**: Framer Motion
- **Charts**: Recharts
- **Icons**: Lucide React

## Structure

```text
artifacts/
├── api-server/             # Express API server
│   └── src/routes/openai/ # OpenAI conversation routes
└── delta-dashboard/        # React + Vite frontend
    └── src/
        ├── components/     # TeamCard, StatsDashboard, AIAssistant
        ├── hooks/          # use-chat-stream.ts
        ├── lib/            # data.ts (team/API placeholder data)
        └── pages/          # Dashboard.tsx
lib/
├── api-spec/               # OpenAPI spec + Orval codegen config
├── api-client-react/       # Generated React Query hooks
├── api-zod/                # Generated Zod schemas
├── db/                     # Drizzle ORM schema + DB connection
├── integrations-openai-ai-server/ # OpenAI server-side integration
└── integrations-openai-ai-react/  # OpenAI React-side integration
```

## Features

- 3 teams: Alpha Division (red), Bravo Division (blue), Delta Ops (purple)
- Each team has subteams as clickable hyperlinks (open in new tab)
- Each team has expandable API dropdowns with version, endpoint, status, auth, uptime info
- Bottom section: aggregate API stats dashboard with charts
- Floating AI assistant (bottom-right) for questions about teams/APIs
- Delta branding (dark navy, red/blue/purple accents)

## AI Assistant

- AI knows all team, subteam, and API info via system prompt
- Uses OpenAI gpt-5.2 via Replit AI Integrations (no API key needed, billed to Replit credits)
- Conversations persisted in PostgreSQL (conversations + messages tables)
- Streaming SSE responses

## Routes

- `GET /api/healthz` — health check
- `GET /api/openai/conversations` — list conversations
- `POST /api/openai/conversations` — create conversation
- `GET /api/openai/conversations/:id` — get conversation with messages
- `DELETE /api/openai/conversations/:id` — delete conversation
- `POST /api/openai/conversations/:id/messages` — send message (SSE streaming)
