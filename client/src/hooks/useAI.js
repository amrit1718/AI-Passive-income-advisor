import { useState, useCallback } from 'react';
import { generateRecommendations } from '../lib/claudeClient';
import { streamClaude } from '../lib/claudeClient';
import useStore from '../store/useStore';

export function useRecommendations() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const { setRecommendations, showToast, addXP } = useStore();

  const generate = useCallback(async (userProfile) => {
    setLoading(true);
    setError(null);
    try {
      const recs = await generateRecommendations(userProfile);
      setRecommendations(recs);
      addXP(100); // Completing onboarding = 100 XP
      showToast('✨ Your personalized plan is ready!');
      return recs;
    } catch (err) {
      setError(err.message);
      showToast('Failed to generate recommendations. Please try again.');
      return null;
    } finally {
      setLoading(false);
    }
  }, [setRecommendations, showToast, addXP]);

  return { generate, loading, error };
}

export function useChat() {
  const [streaming, setStreaming] = useState(false);
  const { chatHistory, addChatMessage, updateLastMessage, showToast } = useStore();

  const sendMessage = useCallback(async (userText) => {
    if (!userText.trim() || streaming) return;

    // Add user message
    addChatMessage({ role: 'user', content: userText });

    // Add placeholder assistant message
    addChatMessage({ role: 'assistant', content: '' });
    setStreaming(true);

    try {
      const history = [
        ...chatHistory,
        { role: 'user', content: userText },
      ].map((m) => ({ role: m.role, content: m.content }));

      await streamClaude(
        history,
        (text) => updateLastMessage(text),
        () => setStreaming(false)
      );
    } catch (err) {
      updateLastMessage('Sorry, I encountered an error. Please try again. 🙏');
      setStreaming(false);
    }
  }, [chatHistory, addChatMessage, updateLastMessage, streaming]);

  return { sendMessage, streaming };
}
