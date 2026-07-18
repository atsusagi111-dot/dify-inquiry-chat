const DIFY_API_URL = (import.meta.env.VITE_DIFY_API_URL || 'https://api.dify.ai/v1').replace(/\/+$/, '');
const DIFY_API_KEY = import.meta.env.VITE_DIFY_API_KEY;

interface DifyStreamEvent {
  event: string;
  answer?: string;
  conversation_id?: string;
  message?: string;
}

export interface SendChatMessageParams {
  query: string;
  conversationId?: string;
  user: string;
  onChunk: (text: string) => void;
  onConversationId: (id: string) => void;
  signal?: AbortSignal;
}

/**
 * Calls the Dify Chat Messages API in streaming mode and feeds each answer
 * chunk to `onChunk` as it arrives over SSE.
 */
export async function sendChatMessage({
  query,
  conversationId,
  user,
  onChunk,
  onConversationId,
  signal,
}: SendChatMessageParams): Promise<void> {
  if (!DIFY_API_KEY) {
    throw new Error('Dify APIキーが設定されていません。.envのVITE_DIFY_API_KEYを設定してください。');
  }

  const response = await fetch(`${DIFY_API_URL}/chat-messages`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${DIFY_API_KEY}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      inputs: {},
      query,
      response_mode: 'streaming',
      conversation_id: conversationId || undefined,
      user,
    }),
    signal,
  });

  if (!response.ok || !response.body) {
    const detail = await response.text().catch(() => '');
    throw new Error(`Dify APIエラー (${response.status}): ${detail || response.statusText}`);
  }

  const reader = response.body.getReader();
  const decoder = new TextDecoder();
  // SSE lines can arrive split across chunk boundaries, so keep the
  // trailing partial line in `buffer` until the next read completes it.
  let buffer = '';

  while (true) {
    const { done, value } = await reader.read();
    if (done) break;

    buffer += decoder.decode(value, { stream: true });
    const lines = buffer.split('\n');
    buffer = lines.pop() ?? '';

    for (const line of lines) {
      const trimmed = line.trim();
      if (!trimmed.startsWith('data:')) continue;

      const payload = trimmed.slice(5).trim();
      if (!payload) continue;

      let event: DifyStreamEvent;
      try {
        event = JSON.parse(payload);
      } catch {
        continue;
      }

      if (event.conversation_id) {
        onConversationId(event.conversation_id);
      }

      if (event.event === 'message' || event.event === 'agent_message') {
        if (event.answer) onChunk(event.answer);
      } else if (event.event === 'error') {
        throw new Error(event.message || 'Dify APIでエラーが発生しました。');
      }
    }
  }
}
