# Final Countdown Vapi

A Next.js application integrating with Vapi.ai for voice AI assistants. This project allows you to use any assistant configuration or assistant ID from your Vapi dashboard.

## Features

- 🎙️ Voice AI integration with Vapi.ai
- 🔧 Flexible assistant configuration (use assistant ID or custom config)
- 🎨 Modern UI with Tailwind CSS
- 📱 Responsive design
- 🌙 Dark mode support

## Setup

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Configure environment variables:**

   Copy the `.env.local` file and add your Vapi credentials:
   ```bash
   NEXT_PUBLIC_VAPI_PUBLIC_KEY=your_vapi_public_key_here
   NEXT_PUBLIC_ASSISTANT_ID=your_assistant_id_here  # Optional
   ```

   You can get these from your [Vapi Dashboard](https://dashboard.vapi.ai/).

3. **Run the development server:**
   ```bash
   npm run dev
   ```

   Open [http://localhost:3000](http://localhost:3000) to view the app.

## Usage

### Using an Assistant ID

If you have a pre-configured assistant in your Vapi dashboard, simply add its ID to your environment variables:

```bash
NEXT_PUBLIC_ASSISTANT_ID=your_assistant_id_here
```

### Using Custom Assistant Configuration

If you prefer to configure the assistant directly in code, you can modify the `defaultAssistantConfig` in `src/app/page.tsx`:

```javascript
const defaultAssistantConfig = {
  model: {
    provider: "openai",
    model: "gpt-4",
    systemPrompt: "Your custom system prompt here"
  },
  voice: {
    provider: "11labs",
    voiceId: "paula"
  },
  firstMessage: "Hello! How can I help you?"
};
```

## Project Structure

- `src/components/VapiAssistant.tsx` - Main Vapi integration component
- `src/app/page.tsx` - Home page with assistant configuration
- `.env.local` - Environment variables for Vapi credentials

## Customization

The app supports both assistant ID and custom configuration approaches:

1. **Assistant ID**: Use a pre-configured assistant from your Vapi dashboard
2. **Custom Config**: Define assistant behavior directly in the code

The app will automatically use the assistant ID if provided, otherwise it falls back to the custom configuration.

## Learn More

- [Vapi.ai Documentation](https://docs.vapi.ai)
- [Vapi Web SDK](https://www.npmjs.com/package/@vapi-ai/web)
- [Next.js Documentation](https://nextjs.org/docs)
