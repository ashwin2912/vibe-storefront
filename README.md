# AI Storefront Editor

AI-powered storefront customization with natural language.

## Architecture

```
Frontend (Next.js) → Backend (Node.js + Claude) → Preview (Vite React)
     :3000                    :8080                      :5173
```

## Setup

### 1. Backend
```bash
cd backend
npm install
cp .env.example .env  # Add your ANTHROPIC_API_KEY
npm run dev
```

### 2. Preview App
```bash
cd preview-app/vibe-storefront
npm install
npm run dev
```

### 3. Frontend
```bash
cd frontend
npm install
npm run dev
```

## Usage

1. Open `http://localhost:3000`
2. Type: "Make the header blue"
3. Watch the preview update in real-time

## Features

- Natural language color editing
- Claude AI integration
- Real-time preview with hot reload
- CSS variable manipulation

## Tech Stack

- **Frontend**: Next.js 14, TypeScript, Tailwind CSS
- **Backend**: Express, TypeScript, Anthropic SDK
- **Preview**: Vite, React, TypeScript
