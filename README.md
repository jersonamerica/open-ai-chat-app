# AI Chat Application

A modern, full-featured AI chat application built with Next.js, React, TypeScript, and TailwindCSS. This app integrates with OpenAI's API to provide intelligent conversational responses powered by GPT-3.5-turbo.

## Features

- 🎨 **Modern UI** - Clean, responsive interface with a professional design
- 💬 **Conversation History** - Persistent chat history with local storage support
- 🌓 **Dark/Light Mode** - Built-in theme toggle for comfortable viewing in any environment
- 🤖 **OpenAI Integration** - Powered by OpenAI's GPT models for intelligent responses
- 📱 **Responsive Design** - Works seamlessly on desktop and mobile devices
- ⚡ **Fast Performance** - Built with modern web technologies for optimal speed
- 🎯 **User-Friendly** - Intuitive interface with conversation management
- 💾 **Auto-Save** - Conversations automatically saved to browser storage

## Tech Stack

- **Framework**: [Next.js 14+](https://nextjs.org/)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [TailwindCSS](https://tailwindcss.com/)
- **UI Library**: [React](https://react.dev/)
- **State Management**: [Zustand](https://github.com/pmndrs/zustand)
- **Theme**: [next-themes](https://github.com/pacocoursey/next-themes)
- **Icons**: [Lucide React](https://lucide.dev/)
- **AI Integration**: [OpenAI Node.js Client](https://github.com/openai/node-sdk)

## Project Structure

```
src/
├── app/
│   ├── api/
│   │   └── chat/
│   │       └── route.ts          # OpenAI API integration
│   ├── globals.css               # Global styles
│   ├── layout.tsx                # Root layout with providers
│   └── page.tsx                  # Main page
├── components/
│   ├── ChatWindow.tsx            # Main chat interface
│   ├── ConversationSidebar.tsx   # Conversation history sidebar
│   ├── Message.tsx               # Individual message component
│   ├── MessageInput.tsx          # Message input component
│   ├── MessageList.tsx           # Messages list component
│   ├── Providers.tsx             # App providers (Theme, etc.)
│   └── ThemeToggle.tsx           # Dark/light mode toggle
├── store/
│   └── useConversationStore.ts   # Zustand store for conversations
└── types/
    └── index.ts                  # TypeScript type definitions
```

## Getting Started

### Prerequisites

- Node.js 18+ and npm (or yarn/pnpm)
- OpenAI API key

### Installation

1. **Clone the repository** (or use the existing project):

   ```bash
   cd ai-chat-app
   ```

2. **Install dependencies**:

   ```bash
   npm install
   ```

3. **Configure OpenAI API Key**:
   - Create or edit `.env.local` in the project root
   - Add your OpenAI API key:
     ```
     OPENAI_API_KEY=your_api_key_here
     ```

### Getting Your OpenAI API Key

1. Go to [OpenAI Platform](https://platform.openai.com/)
2. Sign up or log in to your account
3. Navigate to [API Keys](https://platform.openai.com/api-keys)
4. Click "Create new secret key"
5. Copy the key and add it to your `.env.local` file

**Important**: Never commit `.env.local` to version control. The `.gitignore` file already excludes it.

### Running the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to see the app.

The app will auto-reload when you make changes to the code.

## Usage

1. **Start a New Chat**: Click the "New Chat" button in the sidebar to create a new conversation
2. **Send Messages**: Type your message in the input field and press Enter or click the Send button
3. **View History**: Your conversations are automatically saved and appear in the sidebar
4. **Manage Conversations**:
   - Rename conversations by clicking the edit icon
   - Delete conversations by clicking the trash icon
5. **Toggle Theme**: Click the sun/moon icon in the header to switch between light and dark modes

## Configuration

### Customizing the AI Model

To use a different OpenAI model, edit `src/app/api/chat/route.ts`:

```typescript
const response = await openai.chat.completions.create({
  model: "gpt-4", // Change to 'gpt-4', 'gpt-4-turbo-preview', 'gpt-3.5-turbo', etc.
  messages: [
    {
      role: "system",
      content:
        "You are a helpful AI assistant. Provide clear, concise, and accurate responses.",
    },
    {
      role: "user",
      content: message,
    },
  ],
  max_tokens: 2048,
  temperature: 0.7,
});
```

### Available Models

- `gpt-4` - Most capable model (requires API access)
- `gpt-4-turbo-preview` - Better than GPT-3.5 with faster generation
- `gpt-3.5-turbo` - Fast and cost-effective (default)

## Building for Production

```bash
npm run build
```

This creates an optimized production build.

### Deploying to Vercel

The easiest way to deploy is using [Vercel](https://vercel.com), created by the Next.js team:

1. **Push your code to GitHub**:

   ```bash
   git add .
   git commit -m "Initial commit"
   git push origin main
   ```

2. **Connect to Vercel**:
   - Go to [Vercel](https://vercel.com/new)
   - Import your GitHub repository
   - Vercel will auto-detect Next.js settings

3. **Add Environment Variables**:
   - In the Vercel dashboard, go to Settings → Environment Variables
   - Add `OPENAI_API_KEY` with your API key value
   - Redeploy your application

4. **Deploy**:
   - Vercel will automatically build and deploy your app
   - Your app will be available at a Vercel URL

### Deploying Elsewhere

For deploying to other platforms, refer to the [Next.js Deployment Documentation](https://nextjs.org/docs/app/building-your-application/deploying).

## API Reference

### POST `/api/chat`

Sends a message and gets a response from OpenAI.

**Request Body**:

```json
{
  "message": "Your message here",
  "conversationId": "conversation-id"
}
```

**Response**:

```json
{
  "message": {
    "id": "message-id",
    "role": "assistant",
    "content": "Response from OpenAI",
    "timestamp": "2024-02-08T10:30:00Z"
  },
  "conversationId": "conversation-id"
}
```

## Performance Optimization

- **Lazy Loading**: Components are code-split automatically
- **Image Optimization**: Next.js optimizes images automatically
- **CSS Optimization**: TailwindCSS purges unused styles
- **Local Storage**: Conversations cached in browser for fast access

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Cost Considerations

OpenAI API calls are not free. Be aware of:

- **Input tokens**: Charged per 1,000 tokens
- **Output tokens**: Charged per 1,000 tokens (usually at a higher rate)
- **Pricing**: Check [OpenAI Pricing](https://openai.com/pricing) for current rates

Monitor your API usage in the [OpenAI Dashboard](https://platform.openai.com/account/usage/overview).

## Troubleshooting

### "API key is not configured" error

- Ensure `.env.local` exists in the project root
- Restart the development server after adding the API key
- Check that the key is correctly copied without extra spaces

### "Failed to get response" error

- Verify your OpenAI API key is valid
- Check if you have sufficient API credits
- Review OpenAI's status page for any service issues
- Check browser console for detailed error messages

### Dark Mode Not Working

- Clear browser cache and localStorage
- Hard refresh the page (Ctrl+Shift+R or Cmd+Shift+R)
- Check that JavaScript is enabled

### Conversations Not Saving

- Check browser's localStorage is not disabled
- Ensure cookies are enabled in browser settings
- Try using an incognito/private window to test

## Contributing

Contributions are welcome! Feel free to:

- Report bugs
- Suggest new features
- Submit pull requests
- Improve documentation

## License

This project is open source and available under the MIT License.

## Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [React Documentation](https://react.dev/)
- [TailwindCSS Documentation](https://tailwindcss.com/docs)
- [OpenAI API Documentation](https://platform.openai.com/docs)
- [TypeScript Documentation](https://www.typescriptlang.org/docs/)

## Support

For issues, questions, or suggestions, please open an issue in the repository.

---

**Note**: This application requires a valid OpenAI API key to function. API usage incurs costs based on the number of tokens processed. Please review OpenAI's pricing before deploying to production.
