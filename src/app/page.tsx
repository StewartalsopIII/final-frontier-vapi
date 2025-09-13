import VapiAssistant from '@/components/VapiAssistant';

export default function Home() {
  const publicKey = process.env.NEXT_PUBLIC_VAPI_PUBLIC_KEY || '';
  const assistantId = process.env.NEXT_PUBLIC_ASSISTANT_ID;

  const defaultAssistantConfig = {
    model: {
      provider: "openai",
      model: "gpt-4",
      systemPrompt: "You're a versatile AI assistant named Vapi. You are helpful, friendly, and concise in your responses. Keep conversations natural and engaging."
    },
    voice: {
      provider: "11labs",
      voiceId: "paula"
    },
    firstMessage: "Hello! I'm your AI voice assistant. How can I help you today?"
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800">
      <div className="container mx-auto px-4 py-8">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Final Countdown Vapi
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Experience the power of voice AI with customizable assistants.
            Configure your environment variables to get started.
          </p>
        </div>

        <div className="max-w-2xl mx-auto bg-white dark:bg-gray-800 rounded-xl shadow-lg p-8">
          {!publicKey ? (
            <div className="text-center py-8">
              <div className="bg-yellow-100 dark:bg-yellow-900 border border-yellow-400 dark:border-yellow-600 text-yellow-800 dark:text-yellow-200 px-4 py-3 rounded mb-4">
                <p className="font-semibold">Setup Required</p>
                <p className="text-sm mt-1">
                  Please add your Vapi public key to the .env.local file to get started.
                </p>
              </div>
              <div className="text-left bg-gray-50 dark:bg-gray-900 p-4 rounded font-mono text-sm">
                <p>NEXT_PUBLIC_VAPI_PUBLIC_KEY=your_key_here</p>
                <p>NEXT_PUBLIC_ASSISTANT_ID=your_assistant_id (optional)</p>
              </div>
            </div>
          ) : (
            <VapiAssistant
              publicKey={publicKey}
              assistantId={assistantId}
              assistantConfig={!assistantId ? defaultAssistantConfig : undefined}
            />
          )}
        </div>

        <div className="mt-8 text-center text-sm text-gray-500 dark:text-gray-400">
          <p>
            Powered by{' '}
            <a
              href="https://vapi.ai"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-blue-600 dark:hover:text-blue-400"
            >
              Vapi.ai
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
