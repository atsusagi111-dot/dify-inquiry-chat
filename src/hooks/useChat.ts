import { useCallback, useRef, useState } from 'react';
import type { Message } from '../types/chat';
import { EXAMPLE_QUESTIONS, INITIAL_MESSAGE } from '../data/dummyData';
import { sendChatMessage } from '../lib/dify';

/**
 * Chat state + actions, backed by the Dify Chat Messages API (streaming).
 */
export interface UseChat {
  messages: Message[];
  /** True while waiting for an AI reply. */
  isResponding: boolean;
  /** Tappable suggestion questions. */
  exampleQuestions: typeof EXAMPLE_QUESTIONS;
  /** Send a user message and trigger an AI reply. */
  sendMessage: (text: string) => void;
  /** Clear the conversation back to the initial greeting. */
  resetChat: () => void;
}

const createId = () =>
  typeof crypto !== 'undefined' && 'randomUUID' in crypto
    ? crypto.randomUUID()
    : `m-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;

const DIFY_USER_ID_KEY = 'dify-chat-user-id';

/** Stable per-browser identifier Dify uses to scope conversations to this user. */
function getOrCreateUserId(): string {
  let id = localStorage.getItem(DIFY_USER_ID_KEY);
  if (!id) {
    id = createId();
    localStorage.setItem(DIFY_USER_ID_KEY, id);
  }
  return id;
}

export function useChat(): UseChat {
  const [messages, setMessages] = useState<Message[]>([INITIAL_MESSAGE]);
  const [isResponding, setIsResponding] = useState(false);
  // Guard ref so a rapid second submit can't double-fire while responding.
  const respondingRef = useRef(false);
  // Dify conversation_id, empty string starts a new conversation.
  const conversationIdRef = useRef('');
  const userIdRef = useRef(getOrCreateUserId());

  const appendMessage = useCallback((message: Message) => {
    setMessages((prev) => [...prev, message]);
  }, []);

  const updateMessageText = useCallback((id: string, updater: (prev: string) => string) => {
    setMessages((prev) => prev.map((m) => (m.id === id ? { ...m, text: updater(m.text) } : m)));
  }, []);

  const sendMessage = useCallback(
    (text: string) => {
      const trimmed = text.trim();
      if (!trimmed || respondingRef.current) return;

      respondingRef.current = true;
      setIsResponding(true);

      appendMessage({
        id: createId(),
        sender: 'user',
        text: trimmed,
        createdAt: Date.now(),
      });

      const aiMessageId = createId();
      appendMessage({
        id: aiMessageId,
        sender: 'ai',
        text: '',
        createdAt: Date.now(),
      });

      sendChatMessage({
        query: trimmed,
        conversationId: conversationIdRef.current,
        user: userIdRef.current,
        onChunk: (chunk) => updateMessageText(aiMessageId, (prev) => prev + chunk),
        onConversationId: (id) => {
          conversationIdRef.current = id;
        },
      })
        .catch((error: unknown) => {
          const message = error instanceof Error ? error.message : '不明なエラーが発生しました。';
          updateMessageText(aiMessageId, () => `すみません、エラーが発生しました。\n${message}`);
        })
        .finally(() => {
          respondingRef.current = false;
          setIsResponding(false);
        });
    },
    [appendMessage, updateMessageText],
  );

  const resetChat = useCallback(() => {
    setMessages([{ ...INITIAL_MESSAGE, createdAt: Date.now() }]);
    respondingRef.current = false;
    setIsResponding(false);
    conversationIdRef.current = '';
  }, []);

  return {
    messages,
    isResponding,
    exampleQuestions: EXAMPLE_QUESTIONS,
    sendMessage,
    resetChat,
  };
}
