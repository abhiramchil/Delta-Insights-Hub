import { useState, useCallback, useRef } from 'react';
import { createOpenaiConversation } from '@workspace/api-client-react';

export type ChatMessage = {
  id: string;
  role: 'user' | 'assistant';
  content: string;
};

export function useChatStream() {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [isTyping, setIsTyping] = useState(false);
  const [conversationId, setConversationId] = useState<number | null>(null);
  const [error, setError] = useState<string | null>(null);
  const abortControllerRef = useRef<AbortController | null>(null);

  const sendMessage = useCallback(async (content: string) => {
    if (!content.trim()) return;

    setError(null);
    const userMsgId = Date.now().toString();
    setMessages(prev => [...prev, { id: userMsgId, role: 'user', content }]);
    setIsTyping(true);

    try {
      let currentId = conversationId;
      
      // Create conversation if it doesn't exist yet
      if (!currentId) {
        const conv = await createOpenaiConversation({ title: 'Dashboard Support' });
        currentId = conv.id;
        setConversationId(currentId);
      }

      abortControllerRef.current = new AbortController();
      
      const response = await fetch(`/api/openai/conversations/${currentId}/messages`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ content }),
        signal: abortControllerRef.current.signal,
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      if (!response.body) {
        throw new Error('No response body');
      }

      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      const assistantMsgId = (Date.now() + 1).toString();

      // Add empty assistant message placeholder
      setMessages(prev => [...prev, { id: assistantMsgId, role: 'assistant', content: '' }]);

      let done = false;
      while (!done) {
        const { value, done: readerDone } = await reader.read();
        done = readerDone;
        if (value) {
          const chunk = decoder.decode(value, { stream: true });
          const lines = chunk.split('\n');
          
          for (const line of lines) {
            if (line.startsWith('data: ')) {
              const dataStr = line.slice(6);
              if (dataStr.trim() === '[DONE]') continue;
              
              try {
                const data = JSON.parse(dataStr);
                if (data.done) {
                  done = true;
                  break;
                }
                if (data.content) {
                  setMessages(prev => prev.map(msg => 
                    msg.id === assistantMsgId 
                      ? { ...msg, content: msg.content + data.content } 
                      : msg
                  ));
                }
              } catch (e) {
                // Ignore incomplete JSON chunks and wait for the rest
                console.debug('Incomplete chunk:', dataStr);
              }
            }
          }
        }
      }
    } catch (err: any) {
      if (err.name !== 'AbortError') {
        console.error('Chat error:', err);
        setError('Failed to connect to AI assistant.');
        setMessages(prev => [...prev, { 
          id: Date.now().toString(), 
          role: 'assistant', 
          content: 'Sorry, I encountered an error while processing your request.' 
        }]);
      }
    } finally {
      setIsTyping(false);
      abortControllerRef.current = null;
    }
  }, [conversationId]);

  const stopGeneration = useCallback(() => {
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
      setIsTyping(false);
    }
  }, []);

  return {
    messages,
    isTyping,
    sendMessage,
    stopGeneration,
    error
  };
}
