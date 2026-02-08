# Quick Start Guide - AI Chat Application

This guide will help you get the AI Chat Application up and running in minutes.

## Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (version 18 or later) - [Download](https://nodejs.org/)
- **npm** (comes with Node.js)
- A text editor or IDE (VS Code recommended)
- An OpenAI API key

## Step 1: Get Your OpenAI API Key

### 1.1 Create an OpenAI Account

1. Visit [OpenAI Platform](https://platform.openai.com)
2. Click "Sign up" or "Log in"
3. Follow the authentication process
4. Complete any required profile information

### 1.2 Create an API Key

1. Once logged in, click your profile icon in the top right corner
2. Select "API keys" from the dropdown menu
3. Click "Create new secret key"
4. Choose a name for your key
5. Copy the key immediately (you won't see it again!)
6. Store it in a safe place - you'll need it in the next step

### 1.3 Set Up Billing (Important!)

1. Go to [Billing Overview](https://platform.openai.com/account/billing/overview)
2. Add a payment method
3. Set up usage limits to control costs: Go to [Usage Limits](https://platform.openai.com/account/billing/limits)

## Step 2: Configure the Application

### 2.1 Set Your API Key

1. In the project root directory, locate or create the `.env.local` file
2. Add the following line:
   ```
   OPENAI_API_KEY=sk-your-api-key-here
   ```
   Replace `sk-your-api-key-here` with your actual API key
3. Save the file

**Security Note**: Never commit `.env.local` to version control. It's already in `.gitignore`.

## Step 3: Install Dependencies

Open a terminal in the project directory and run:

```bash
npm install
```

This will install all the necessary packages including:

- Next.js
- React
- TailwindCSS
- OpenAI API client
- And other dependencies

## Step 4: Start the Application

In the same terminal, run:

```bash
npm run dev
```

You should see output like:

```
> ai-chat-app@0.1.0 dev
> next dev

  ▲ Next.js 16.1.6 (Turbopack)
  - Local:        http://localhost:3000
  - Environments: .env.local

  ✓ Ready in 1.5s
```

## Step 5: Open the Application

1. Open your web browser (Chrome, Firefox, Safari, or Edge)
2. Navigate to [http://localhost:3000](http://localhost:3000)
3. You should see the AI Chat Application

## Step 6: Test the Chat

1. **Create a new conversation**: Click the "New Chat" button in the left sidebar
2. **Type a message**: In the input field at the bottom, type something like "Hello, how are you?"
3. **Send the message**: Press Enter or click the Send button
4. **Wait for response**: The AI will process your message and respond

## Common Issues & Solutions

### Issue: "API key is not configured"

**Solution**:

- Check that `.env.local` exists in the project root
- Verify the API key is correctly formatted: `OPENAI_API_KEY=sk-...`
- Restart the development server (stop with Ctrl+C, then run `npm run dev` again)

### Issue: "Failed to get response" or "401 Unauthorized"

**Solution**:

- Verify your API key is correct (no extra spaces or characters)
- Check that your OpenAI account has active billing
- Ensure you haven't exceeded your usage limit

### Issue: Messages not saving

**Solution**:

- Check that localStorage is enabled in your browser
- Try clearing browser cache and cookies
- Use an incognito/private window to test

### Issue: Dark mode not toggling

**Solution**:

- Hard refresh the page (Ctrl+Shift+R on Windows/Linux, Cmd+Shift+R on Mac)
- Clear browser cache
- Check that JavaScript is enabled

## Features to Try

### 1. Multiple Conversations

- Create multiple chats by clicking "New Chat"
- Click any conversation to switch between them
- All conversations are automatically saved

### 2. Rename Conversations

- Hover over a conversation in the sidebar
- Click the edit icon (pencil)
- Type a new name and press Enter

### 3. Delete Conversations

- Hover over a conversation in the sidebar
- Click the delete icon (trash can)
- The conversation will be permanently removed

### 4. Toggle Dark Mode

- Click the sun/moon icon in the top right
- The theme will switch between light and dark modes
- Your preference is saved in browser settings

## Next Steps

### Customize the AI Behavior

Edit [src/app/api/chat/route.ts](../src/app/api/chat/route.ts) to:

1. **Change the AI model**:

   ```typescript
   model: "gpt-4"; // or 'gpt-4-turbo-preview'
   ```

2. **Adjust temperature** (higher = more creative):

   ```typescript
   temperature: 0.9; // 0-2, default is 0.7
   ```

3. **Change system prompt**:
   ```typescript
   {
     role: 'system',
     content: 'You are a helpful AI assistant specialized in Python programming.',
   }
   ```

### Deploy to Production

When you're ready to share your app:

**Option 1: Vercel (Easiest)**

1. Push your code to GitHub
2. Go to [Vercel](https://vercel.com)
3. Click "Import Project"
4. Select your repository
5. Add `OPENAI_API_KEY` environment variable
6. Deploy!

**Option 2: Other Platforms**

- See the README.md file for detailed deployment instructions for other platforms

## Cost Estimation

OpenAI API pricing varies by model:

| Model         | Input Cost            | Output Cost           |
| ------------- | --------------------- | --------------------- |
| GPT-3.5-turbo | $0.0005 per 1K tokens | $0.0015 per 1K tokens |
| GPT-4         | $0.03 per 1K tokens   | $0.06 per 1K tokens   |
| GPT-4 Turbo   | $0.01 per 1K tokens   | $0.03 per 1K tokens   |

**Rough Estimates**:

- 1 simple conversation (5 exchanges) ≈ $0.01 with GPT-3.5-turbo
- 100 conversations ≈ $1.00 with GPT-3.5-turbo

Monitor your usage at [OpenAI Usage Dashboard](https://platform.openai.com/account/usage/overview)

## Tips for Reducing Costs

1. Use `gpt-3.5-turbo` instead of `gpt-4` (10x cheaper)
2. Keep messages concise
3. Set usage limits in OpenAI settings
4. Monitor your usage regularly
5. Consider using the API at off-peak times

## Support

If you encounter issues:

1. Check the [Troubleshooting](#common-issues--solutions) section above
2. Review the full [README.md](../README.md)
3. Check [OpenAI Status](https://status.openai.com)
4. Visit [OpenAI Help Center](https://help.openai.com)

## What's Next?

- Explore the [codebase structure](../README.md#project-structure)
- Customize the UI in the `src/components` directory
- Add more features (voice input, file uploads, etc.)
- Deploy to production
- Optimize for better performance

**Happy chatting!** 🚀
