'use client';

import { useState, useRef, useEffect } from 'react';
import { useRouter } from 'next/navigation';

interface Message {
  role: 'user' | 'assistant';
  content: string;
}

export default function SessionPage() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [sessionComplete, setSessionComplete] = useState(false);
  const [showCrisisBanner, setShowCrisisBanner] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const router = useRouter();

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // Start the session with initial greeting
  useEffect(() => {
    if (messages.length === 0) {
      const initialGreeting: Message = {
        role: 'assistant',
        content: "Hello, I'm Dr. AI, a virtual assistant conducting your psychiatric intake interview today. I'll be asking you questions about your current concerns, your history, and various aspects of your mental health. Please answer as openly and honestly as you feel comfortable. Everything we discuss will be reviewed by a qualified psychiatrist. Shall we begin?"
      };
      setMessages([initialGreeting]);
    }
  }, []);

  const sendMessage = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage: Message = {
      role: 'user',
      content: input.trim()
    };

    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);
    setError('');

    // Add an empty assistant message that we'll update with streaming content
    const assistantMessageIndex = messages.length + 1;
    setMessages(prev => [...prev, { role: 'assistant', content: '' }]);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          message: userMessage.content,
          conversationHistory: messages
        }),
      });

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.error || 'Failed to get response');
      }

      // Handle streaming response
      const reader = response.body?.getReader();
      if (!reader) {
        throw new Error('No response body');
      }

      const decoder = new TextDecoder();
      let accumulatedContent = '';

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        const chunk = decoder.decode(value, { stream: true });
        const lines = chunk.split('\n').filter(line => line.trim() !== '');

        for (const line of lines) {
          if (line.startsWith('data: ')) {
            const data = line.slice(6);
            if (data === '[DONE]') break;

            try {
              const parsed = JSON.parse(data);
              if (parsed.content) {
                accumulatedContent += parsed.content;
                // Update the assistant message with accumulated content
                setMessages(prev => {
                  const newMessages = [...prev];
                  newMessages[assistantMessageIndex] = {
                    role: 'assistant',
                    content: accumulatedContent
                  };
                  return newMessages;
                });
              }
            } catch (e) {
              // Skip invalid JSON
            }
          }
        }
      }

      // Check if the response contains the intake record JSON
      if (accumulatedContent.includes('"sessionComplete": true')) {
        try {
          // Extract JSON from the response (it might be wrapped in markdown code blocks)
          const jsonMatch = accumulatedContent.match(/```json\s*([\s\S]*?)\s*```/) || 
                           accumulatedContent.match(/({[\s\S]*"sessionComplete":\s*true[\s\S]*})/);
          
          if (jsonMatch) {
            const jsonStr = jsonMatch[1] || jsonMatch[0];
            const intakeRecord = JSON.parse(jsonStr);
            
            // Store the intake record in localStorage
            localStorage.setItem('intakeRecord', JSON.stringify(intakeRecord));
            
            // Mark session as complete
            setSessionComplete(true);
          }
        } catch (e) {
          console.error('Failed to parse intake record JSON:', e);
        }
      }

      // Check for crisis keywords in the accumulated content
      const crisisKeywords = [
        'want to die',
        'kill myself',
        'suicide',
        'suicidal',
        'end my life',
        'end it all',
        'not worth living',
        'better off dead',
        'plan to die',
        'planning to die'
      ];

      const lowerContent = accumulatedContent.toLowerCase();
      const hasCrisisKeywords = crisisKeywords.some(keyword => lowerContent.includes(keyword));
      
      if (hasCrisisKeywords && !showCrisisBanner) {
        setShowCrisisBanner(true);
      }
    } catch (err: any) {
      setError(err.message || 'Network error');
      // Remove the empty assistant message if there was an error
      setMessages(prev => prev.slice(0, -1));
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  return (
    <div className="min-h-screen bg-[#f0f4f5] flex flex-col">
      {/* NHS Header */}
      <div className="bg-[#005eb8] text-white">
        <div className="max-w-4xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="text-2xl font-bold">NHS</div>
              <div className="border-l border-white/30 pl-3">
                <h1 className="text-lg font-semibold">Virtual Psychiatric Intake</h1>
              </div>
            </div>
            <div className="text-sm bg-white/10 px-3 py-1 rounded">
              {sessionComplete ? 'Session Complete' : 'Session in progress'}
            </div>
          </div>
        </div>
      </div>

      {/* Session Complete Banner - NHS Green */}
      {sessionComplete && (
        <div className="bg-[#007f3b] border-b-4 border-[#005a29] px-6 py-4">
          <div className="max-w-4xl mx-auto flex justify-between items-center">
            <div className="flex items-center">
              <svg className="h-7 w-7 text-white mr-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <div>
                <p className="text-sm font-bold text-white">
                  Interview Complete
                </p>
                <p className="text-xs text-white/90">
                  Your intake record has been generated and is ready for review
                </p>
              </div>
            </div>
            <button
              onClick={() => router.push('/record')}
              className="bg-white text-[#007f3b] px-6 py-2.5 rounded font-bold hover:bg-gray-100 transition-colors shadow-md"
            >
              View Record
            </button>
          </div>
        </div>
      )}

      {/* Crisis Banner - NHS Red */}
      {showCrisisBanner && (
        <div className="bg-[#d5281b] border-b-4 border-[#9a1d14] px-6 py-4">
          <div className="max-w-4xl mx-auto">
            <div className="flex items-start">
              <svg className="h-8 w-8 text-white mr-4 flex-shrink-0 mt-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
              <div className="flex-1">
                <h3 className="text-lg font-bold text-white mb-2">
                  Crisis Support Available
                </h3>
                <p className="text-white/95 mb-3">
                  If you are in immediate danger or experiencing a mental health crisis, please contact emergency services:
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="bg-white rounded p-4 border-l-4 border-[#212b32]">
                    <p className="font-bold text-[#212b32] text-lg mb-1">Emergency Services</p>
                    <p className="text-[#d5281b] text-2xl font-bold">999</p>
                    <p className="text-sm text-[#4c6272] mt-1">For immediate life-threatening emergencies</p>
                  </div>
                  <div className="bg-white rounded p-4 border-l-4 border-[#212b32]">
                    <p className="font-bold text-[#212b32] text-lg mb-1">Samaritans</p>
                    <p className="text-[#d5281b] text-2xl font-bold">116 123</p>
                    <p className="text-sm text-[#4c6272] mt-1">24/7 confidential emotional support</p>
                  </div>
                </div>
                <button
                  onClick={() => setShowCrisisBanner(false)}
                  className="mt-4 text-sm text-white hover:text-white/90 underline font-semibold"
                >
                  Dismiss this message
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-6 py-8">
        <div className="max-w-4xl mx-auto space-y-6">
          {messages.map((message, index) => (
            <div
              key={index}
              className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-[70%] rounded px-6 py-4 ${
                  message.role === 'user'
                    ? 'bg-[#005eb8] text-white'
                    : 'bg-white text-[#212b32] shadow-sm border-l-4 border-[#005eb8]'
                }`}
              >
                {message.role === 'assistant' && (
                  <div className="flex items-center mb-2">
                    <svg className="h-5 w-5 text-[#005eb8] mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                    </svg>
                    <div className="text-xs font-bold text-[#005eb8]">
                      Dr. AI
                    </div>
                  </div>
                )}
                <div className="whitespace-pre-wrap leading-relaxed">{message.content}</div>
              </div>
            </div>
          ))}

          {isLoading && (
            <div className="flex justify-start">
              <div className="max-w-[70%] rounded px-6 py-4 bg-white shadow-sm border-l-4 border-[#005eb8]">
                <div className="flex items-center mb-2">
                  <svg className="h-5 w-5 text-[#005eb8] mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                  <div className="text-xs font-bold text-[#005eb8]">
                    Dr. AI
                  </div>
                </div>
                <div className="flex space-x-2">
                  <div className="w-2 h-2 bg-[#005eb8] rounded-full animate-bounce"></div>
                  <div className="w-2 h-2 bg-[#005eb8] rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                  <div className="w-2 h-2 bg-[#005eb8] rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                </div>
              </div>
            </div>
          )}

          {error && (
            <div className="bg-[#d5281b] border-l-4 border-[#9a1d14] rounded px-6 py-4 text-white">
              <strong>Error:</strong> {error}
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>
      </div>

      {/* Input Area - NHS Styling */}
      <div className="bg-white border-t-2 border-[#d8dde0] px-6 py-4 shadow-lg">
        <div className="max-w-4xl mx-auto">
          <div className="flex space-x-4">
            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Type your response..."
              disabled={isLoading}
              rows={3}
              className="flex-1 px-4 py-3 border-2 border-[#4c6272] rounded text-[#212b32] focus:ring-4 focus:ring-[#ffeb3b] focus:border-[#212b32] focus:outline-none resize-none disabled:bg-[#f0f4f5] disabled:border-[#d8dde0]"
            />
            <button
              onClick={sendMessage}
              disabled={isLoading || !input.trim()}
              className="px-8 py-3 bg-[#007f3b] text-white font-bold rounded hover:bg-[#005a29] disabled:bg-[#d8dde0] disabled:text-[#4c6272] disabled:cursor-not-allowed transition-colors self-end shadow-md"
            >
              {isLoading ? 'Sending...' : 'Send'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
