# AI Chat Application - Development Instructions

## Project Overview

This is a modern AI Chat Application built with Next.js, React, TypeScript, and TailwindCSS. It integrates with OpenAI's API for intelligent conversational responses.

## Key Features

- Modern responsive UI with dark/light mode support
- Persistent conversation history with local storage
- OpenAI API integration (GPT-3.5-turbo)
- State management with Zustand
- Type-safe TypeScript codebase
- Tailored CSS with TailwindCSS

## Tech Stack

- Next.js 16+ with App Router
- TypeScript
- React
- TailwindCSS
- Zustand (state management)
- next-themes (dark mode)
- OpenAI SDK
- Lucide React (icons)

## Quick Start

### 1. Get OpenAI API Key

- Visit https://platform.openai.com/api-keys
- Create and copy your secret key
- Set up billing in OpenAI account

### 2. Configure Environment

Create `.env.local`:

```
OPENAI_API_KEY=your_key_here
```

### 3. Install & Run

```bash
npm install
npm run dev
```

Visit http://localhost:3000

## Project Structure

```
src/
├── app/api/chat/route.ts      - OpenAI API integration
├── components/                 - React components
│   ├── ChatWindow.tsx          - Main chat interface
│   ├── ConversationSidebar.tsx - Conversation history
│   ├── Message.tsx             - Message display
│   ├── MessageInput.tsx        - User input
│   ├── MessageList.tsx         - Message list
│   ├── Providers.tsx           - App providers
│   └── ThemeToggle.tsx         - Theme switcher
├── store/useConversationStore.ts - Zustand store
├── types/index.ts             - TypeScript types
└── layout.tsx, page.tsx       - Root layout & main page
```

## Available Commands

```bash
npm run dev      # Start development server
npm run build    # Build for production
npm run start    # Start production server
npm run lint     # Run ESLint
```

## Configuration

### Change AI Model

Edit `src/app/api/chat/route.ts`:

- Change `model: 'gpt-3.5-turbo'` to `'gpt-4'` or `'gpt-4-turbo-preview'`

### Customize System Prompt

Edit the system message content in `src/app/api/chat/route.ts`

### Adjust Response Length

- Modify `max_tokens: 2048` to control max response length
- Adjust `temperature: 0.7` for creativity level (0-2)

## Important Files

- [README.md](../README.md) - Full documentation
- [SETUP.md](../SETUP.md) - Detailed setup guide
- [DEVELOPMENT.md](../DEVELOPMENT.md) - Development guide for customization
- `.env.local` - Environment variables (not versioned)

## Common Tasks

### Create New Conversation

Click "New Chat" button in sidebar

### Rename Conversation

Hover over conversation → Click edit icon

### Switch Models

Edit `src/app/api/chat/route.ts` and change the `model` field

### Change Styling

Edit component files - all use TailwindCSS classes with dark mode support

### Build for Production

```bash
npm run build
npm run start
```

## Deployment

### Vercel (Recommended)

1. Push to GitHub
2. Connect repo to Vercel
3. Add `OPENAI_API_KEY` environment variable
4. Deploy

### Other Platforms

See [README.md](../README.md#deploying-elsewhere) for instructions

## Troubleshooting

### API key errors

- Restart dev server after updating `.env.local`
- Verify key format: `sk-...`

### Messages not sending

- Check browser console for errors
- Verify OpenAI account has active billing
- Check API usage at platform.openai.com

### Dark mode issues

- Clear cache and hard refresh (Ctrl+Shift+R)
- Check JavaScript is enabled

## Cost Considerations

OpenAI API calls incur costs. Monitor usage at:
https://platform.openai.com/account/usage/overview

Estimated costs:

- 100 conversations with GPT-3.5: ~$1.00
- Same with GPT-4: ~$20.00

## Resources

- [Next.js Docs](https://nextjs.org/docs)
- [OpenAI API Docs](https://platform.openai.com/docs)
- [TailwindCSS Docs](https://tailwindcss.com/docs)
- [React Docs](https://react.dev)

## Support

- Check SETUP.md for common issues
- Review DEVELOPMENT.md for customization help
- Check OpenAI status: https://status.openai.com
