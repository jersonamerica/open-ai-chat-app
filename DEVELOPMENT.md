# Development Guide

This guide covers extending and customizing the AI Chat Application for your specific needs.

## Project Overview

The AI Chat Application is built with a modern, modular architecture that makes it easy to extend and customize.

### Key Technologies

- **Next.js 16+**: React framework with file-based routing and API support
- **TypeScript**: Type-safe development
- **TailwindCSS**: Utility-first CSS framework
- **Zustand**: Lightweight state management
- **next-themes**: Built-in dark mode support
- **OpenAI SDK**: Official OpenAI API client

## File Structure & Responsibilities

```
src/
├── app/
│   ├── api/
│   │   └── chat/
│   │       └── route.ts          # Main API handler for chat
│   ├── globals.css               # Global Tailwind styles
│   ├── layout.tsx                # Root layout & providers
│   └── page.tsx                  # Main chat interface
│
├── components/
│   ├── ChatWindow.tsx            # Orchestrates chat UI
│   ├── ConversationSidebar.tsx   # Sidebar with conversation list
│   ├── Message.tsx               # Individual message display
│   ├── MessageInput.tsx          # User input component
│   ├── MessageList.tsx           # List of messages
│   ├── Providers.tsx             # Context providers (Theme, etc)
│   └── ThemeToggle.tsx           # Dark/light mode toggle
│
├── store/
│   └── useConversationStore.ts   # Zustand store for state management
│
└── types/
    └── index.ts                  # TypeScript interfaces
```

## Common Customizations

### 1. Change the AI Model

**File**: [src/app/api/chat/route.ts](src/app/api/chat/route.ts)

```typescript
// Change this line:
model: 'gpt-3.5-turbo',

// To:
model: 'gpt-4',  // or 'gpt-4-turbo-preview'
```

### 2. Modify the System Prompt

**File**: [src/app/api/chat/route.ts](src/app/api/chat/route.ts)

```typescript
{
  role: 'system',
  content: 'Your custom system prompt here',
}
```

Examples:

- **Code Assistant**: "You are an expert programming assistant who helps write clean, efficient code."
- **Writing Coach**: "You are a professional writing coach who helps improve clarity and style."
- **Researcher**: "You are a research assistant who provides detailed, well-sourced information."

### 3. Adjust Temperature and Max Tokens

**File**: [src/app/api/chat/route.ts](src/app/api/chat/route.ts)

```typescript
const response = await openai.chat.completions.create({
  model: 'gpt-3.5-turbo',
  messages: [...],
  max_tokens: 2048,      // Max response length
  temperature: 0.7,      // Creativity level (0-2)
});
```

**Temperature Guide**:

- `0` - Predictable, focused responses
- `0.7` - Balanced (default)
- `1+` - Creative, varied responses

### 4. Change Colors & Styling

**File**: [src/components/\*.tsx](src/components/)

Using TailwindCSS classes:

```tsx
// Light mode classes
className = "bg-white text-slate-900";

// Dark mode classes
className = "dark:bg-slate-800 dark:text-white";
```

**Common color adjustments**:

```tsx
// Change primary button color
bg-blue-600 hover:bg-blue-700     // Blue (default)
bg-purple-600 hover:bg-purple-700 // Purple
bg-green-600 hover:bg-green-700   // Green
```

### 5. Customize the Sidebar

**File**: [src/components/ConversationSidebar.tsx](src/components/ConversationSidebar.tsx)

Example changes:

- Adjust width: Change `w-64` to `w-80` or other values
- Change colors: Modify background and text colors
- Add icons: Use more icons from `lucide-react`

### 6. Modify Message Display

**File**: [src/components/Message.tsx](src/components/Message.tsx)

Example: Add message reactions/voting:

```tsx
<div className="flex gap-2 mt-2">
  <button className="text-sm">👍</button>
  <button className="text-sm">👎</button>
</div>
```

## Advanced Features

### Add Message History to API Calls

Currently, the API only sends the current message. To include conversation history:

**File**: [src/app/api/chat/route.ts](src/app/api/chat/route.ts)

```typescript
export async function POST(request: NextRequest) {
  const { message, conversationId, messages } = await request.json();

  const response = await openai.chat.completions.create({
    model: "gpt-3.5-turbo",
    messages: [
      {
        role: "system",
        content: "You are a helpful AI assistant.",
      },
      // Include previous messages for context
      ...messages.map((m: Message) => ({
        role: m.role,
        content: m.content,
      })),
    ],
    max_tokens: 2048,
  });
  // ... rest of code
}
```

**File**: [src/components/ChatWindow.tsx](src/components/ChatWindow.tsx)

```typescript
const response = await fetch("/api/chat", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({
    message: content,
    conversationId: currentConversationId,
    messages: conversation?.messages || [], // Add this
  }),
});
```

### Add Copy-to-Clipboard Button

**File**: [src/components/Message.tsx](src/components/Message.tsx)

```tsx
import { Copy } from "lucide-react";

export function MessageComponent({ message }: MessageComponentProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(message.content);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className={`...`}>
      <p className="text-sm whitespace-pre-wrap break-words">
        {message.content}
      </p>
      {message.role === "assistant" && (
        <button
          onClick={handleCopy}
          className="text-xs opacity-70 hover:opacity-100 gap-1 flex items-center"
        >
          <Copy size={14} />
          {copied ? "Copied!" : "Copy"}
        </button>
      )}
    </div>
  );
}
```

### Add Markdown Support for AI Responses

Install markdown library:

```bash
npm install react-markdown remark-gfm
```

**File**: [src/components/Message.tsx](src/components/Message.tsx)

```tsx
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

export function MessageComponent({ message }: MessageComponentProps) {
  return (
    <div className={`...`}>
      {message.role === "assistant" ? (
        <ReactMarkdown remarkPlugins={[remarkGfm]}>
          {message.content}
        </ReactMarkdown>
      ) : (
        <p className="text-sm whitespace-pre-wrap break-words">
          {message.content}
        </p>
      )}
    </div>
  );
}
```

### Add Search Across Conversations

**File**: [src/components/ConversationSidebar.tsx](src/components/ConversationSidebar.tsx)

```tsx
const [searchQuery, setSearchQuery] = useState("");

const filteredConversations = conversations.filter((conv) =>
  conv.title.toLowerCase().includes(searchQuery.toLowerCase()),
);

// Add this input to the sidebar header:
<input
  type="text"
  placeholder="Search conversations..."
  value={searchQuery}
  onChange={(e) => setSearchQuery(e.target.value)}
  className="w-full px-3 py-2 rounded border dark:bg-slate-700 dark:border-slate-600"
/>;
```

### Add Message Editing

**Store Change**: [src/store/useConversationStore.ts](src/store/useConversationStore.ts)

```typescript
editMessage: (
  conversationId: string,
  messageId: string,
  newContent: string,
) => {
  set((state) => ({
    conversations: state.conversations.map((conv) =>
      conv.id === conversationId
        ? {
            ...conv,
            messages: conv.messages.map((msg) =>
              msg.id === messageId ? { ...msg, content: newContent } : msg,
            ),
          }
        : conv,
    ),
  }));
};
```

## Environment Variables

### Required

- `OPENAI_API_KEY` - Your OpenAI API key

### Optional (for advanced features)

- `NEXT_PUBLIC_APP_NAME` - Display name (default: "AI Chat App")
- `NODE_ENV` - `development` or `production`

Add to `.env.local`:

```
OPENAI_API_KEY=sk-...
NEXT_PUBLIC_APP_NAME="My Custom AI Chat"
```

## Performance Optimization

### 1. Code Splitting

Next.js automatically code-splits, but you can optimize with dynamic imports:

```typescript
import dynamic from 'next/dynamic';

const ChatWindow = dynamic(() => import('@/components/ChatWindow'), {
  loading: () => <div>Loading...</div>,
});
```

### 2. Memoization

Use React.memo for components that don't change often:

```typescript
export const Message = React.memo(MessageComponent);
```

### 3. API Caching

Add response caching headers in [src/app/api/chat/route.ts](src/app/api/chat/route.ts):

```typescript
return NextResponse.json(
  { message: responseMessage, conversationId },
  {
    headers: { "Cache-Control": "private, no-cache" },
  },
);
```

## Testing

### Unit Tests

Install testing dependencies:

```bash
npm install --save-dev jest @testing-library/react
```

Create [src/**tests**/Message.test.tsx](src/__tests__/Message.test.tsx):

```typescript
import { render, screen } from '@testing-library/react';
import { MessageComponent } from '@/components/Message';

describe('MessageComponent', () => {
  it('renders user message correctly', () => {
    const message = {
      id: '1',
      role: 'user' as const,
      content: 'Test message',
      timestamp: new Date(),
    };

    render(<MessageComponent message={message} />);
    expect(screen.getByText('Test message')).toBeInTheDocument();
  });
});
```

## Debugging

### Enable Debug Logging

**File**: [src/app/api/chat/route.ts](src/app/api/chat/route.ts)

```typescript
console.log("Received message:", message);
console.log("API Response:", response);
```

### Browser DevTools

1. Open Chrome/Firefox DevTools (F12)
2. Go to Console tab
3. Set breakpoints in Sources tab
4. Use Network tab to inspect API calls

## Deployment

### Build for Production

```bash
npm run build
npm run start
```

### Environment Variables in Production

Set in your host provider (Vercel, Heroku, etc.):

- `OPENAI_API_KEY` - Your production API key
- Add any other environment variables needed

## Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [OpenAI API Guide](https://platform.openai.com/docs/guides/gpt)
- [TailwindCSS Docs](https://tailwindcss.com/docs)
- [React Documentation](https://react.dev)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)

## Getting Help

- Check existing code comments
- Review the [README.md](README.md)
- Check the [SETUP.md](SETUP.md) for common issues
- Visit project repository for issues/discussions

---

**Keep building!** 🚀
