# AI Chat Application - Quick Reference

## 📚 Documentation Files

Choose a guide based on your needs:

| Document                         | Purpose                                     |
| -------------------------------- | ------------------------------------------- |
| [README.md](README.md)           | Complete feature overview and documentation |
| [SETUP.md](SETUP.md)             | Step-by-step setup and configuration guide  |
| [DEVELOPMENT.md](DEVELOPMENT.md) | Advanced customization and extension guide  |

## 🚀 Quick Start (5 Minutes)

### 1. Get API Key

```
➡️ Visit https://platform.openai.com/api-keys
➡️ Create a new secret key
➡️ Copy it (you won't see it again!)
```

### 2. Add to .env.local

```bash
OPENAI_API_KEY=sk-your-key-here
```

### 3. Run App

```bash
npm install
npm run dev
```

### 4. Open Browser

```
http://localhost:3000
```

## 📁 Project Structure

```
ai-chat-app/
├── src/
│   ├── app/             # Next.js app directory
│   │   ├── api/chat/    # OpenAI API endpoint
│   │   ├── page.tsx     # Main UI
│   │   └── layout.tsx   # App layout
│   ├── components/      # React components
│   ├── store/           # Zustand state
│   ├── types/           # TypeScript types
│   └── globals.css      # Global styles
├── .env.local           # Your API key (not versioned)
├── .env.example         # Template for .env.local
├── tailwind.config.ts   # Tailwind CSS config
└── tsconfig.json        # TypeScript config
```

## 🎯 Common Tasks

### Change AI Model

**File**: `src/app/api/chat/route.ts`

```typescript
// Line 20: Change model
model: 'gpt-4',  // or 'gpt-3.5-turbo', 'gpt-4-turbo-preview'
```

### Customize AI Behavior

**File**: `src/app/api/chat/route.ts`

```typescript
// Line 16: System prompt
content: 'You are a helpful AI assistant that...'

// Line 27: Temperature (creativity)
temperature: 0.7,  // 0-2, higher = more creative

// Line 28: Max tokens (response length)
max_tokens: 2048,  // Increase for longer responses
```

### Change UI Colors

**File**: Any component file

```tsx
// Light mode class
className = "bg-white text-black";

// Dark mode class (add dark:)
className = "dark:bg-slate-800 dark:text-white";

// Examples
bg - blue - 600; // Button blue
bg - slate - 900; // Dark background
text - slate - 500; // Gray text
```

### Build for Production

```bash
npm run build    # Creates optimized build
npm run start    # Runs production server
```

## 🔧 Development Commands

| Command         | Purpose                        |
| --------------- | ------------------------------ |
| `npm run dev`   | Start dev server (auto-reload) |
| `npm run build` | Build for production           |
| `npm run start` | Start production server        |
| `npm run lint`  | Check code quality             |

## 🛠️ Configuration Files

| File                 | Purpose                                    |
| -------------------- | ------------------------------------------ |
| `.env.local`         | Your sensitive variables (API keys)        |
| `.env.example`       | Template showing what variables are needed |
| `tailwind.config.ts` | Tailwind CSS customization                 |
| `next.config.ts`     | Next.js configuration                      |
| `tsconfig.json`      | TypeScript configuration                   |

## ⚙️ Component Reference

### Core Components

**ChatWindow** (`src/components/ChatWindow.tsx`)

- Main chat interface
- Handles sending/receiving messages
- Manages API calls

**ConversationSidebar** (`src/components/ConversationSidebar.tsx`)

- Shows conversation history
- Create/delete/rename conversations
- Switch between conversations

**MessageList** (`src/components/MessageList.tsx`)

- Displays all messages
- Auto-scrolls to latest
- Shows loading indicator

**MessageInput** (`src/components/MessageInput.tsx`)

- Text input field
- Send button
- Disabled state during loading

### Supporting Components

**Message** - Individual message display
**ThemeToggle** - Light/dark mode switch
**Providers** - App configuration

## 📊 API Endpoint

### POST `/api/chat`

**Request:**

```json
{
  "message": "Your question here",
  "conversationId": "conversation-id"
}
```

**Response:**

```json
{
  "message": {
    "id": "msg-123",
    "role": "assistant",
    "content": "AI response...",
    "timestamp": "2024-02-08T10:30:00Z"
  },
  "conversationId": "conversation-id"
}
```

## 🐛 Troubleshooting

### Problem: "API key is not configured"

```
✅ Check .env.local exists with OPENAI_API_KEY=sk-...
✅ Restart dev server (Ctrl+C, then npm run dev)
✅ Ensure no extra spaces in key
```

### Problem: "Failed to get response"

```
✅ Verify API key is correct
✅ Check OpenAI account has active billing
✅ Visit https://status.openai.com for service status
```

### Problem: Messages not saving

```
✅ Check localStorage is enabled in browser
✅ Clear browser cache and try again
✅ Check browser console (F12) for errors
```

### Problem: Dark mode not working

```
✅ Hard refresh: Ctrl+Shift+R (Windows) or Cmd+Shift+R (Mac)
✅ Clear browser cache
✅ Check JavaScript is enabled
```

## 💰 Cost Tracking

**Monitor your usage:**

- Dashboard: https://platform.openai.com/account/usage/overview
- Set limits: https://platform.openai.com/account/billing/limits

**Approximate costs:**

- $0.01 per simple conversation (GPT-3.5-turbo)
- $0.10-1.00 per conversation (GPT-4)

## 🚀 Deployment

### Deploy to Vercel (Easiest)

1. Push code to GitHub
2. Go to https://vercel.com/new
3. Select your repository
4. Add `OPENAI_API_KEY` environment variable
5. Click Deploy

### Deploy to Other Platforms

See [README.md](README.md#deploying-elsewhere) for detailed instructions.

## 📚 Resources

- **Framework**: [Next.js Docs](https://nextjs.org/docs)
- **AI**: [OpenAI API Docs](https://platform.openai.com/docs)
- **Styling**: [TailwindCSS Docs](https://tailwindcss.com/docs)
- **UI Library**: [React Docs](https://react.dev)
- **Type Safety**: [TypeScript Docs](https://www.typescriptlang.org/docs/)
- **Icons**: [Lucide Icons](https://lucide.dev)
- **State**: [Zustand Docs](https://github.com/pmndrs/zustand)

## 📞 Getting Help

1. **Setup Issues**: See [SETUP.md](SETUP.md)
2. **Customization**: See [DEVELOPMENT.md](DEVELOPMENT.md)
3. **General Questions**: Check [README.md](README.md)
4. **OpenAI Issues**: Visit https://help.openai.com

## 🎓 Learning Paths

### Beginner

1. Read [SETUP.md](SETUP.md)
2. Get app running
3. Send a test message
4. Try dark mode

### Intermediate

1. Read [DEVELOPMENT.md](DEVELOPMENT.md)
2. Change the system prompt
3. Modify colors/styling
4. Try a different AI model

### Advanced

1. Add message history to API
2. Implement markdown rendering
3. Add copy-to-clipboard
4. Extend with new features

## ✅ Checklist for First Run

- [ ] Node.js 18+ installed (`node --version`)
- [ ] OpenAI API key obtained
- [ ] `.env.local` created with API key
- [ ] `npm install` completed successfully
- [ ] `npm run dev` shows "Ready in Xs" message
- [ ] Browser opens to http://localhost:3000
- [ ] Can type and send messages
- [ ] AI responds to messages
- [ ] Dark mode toggle works
- [ ] Conversations save in sidebar

## 🎉 You're Ready!

Your AI Chat Application is ready to use. Start chatting! 🚀

---

**Need help?** Check the guides above or visit the repository's documentation.
