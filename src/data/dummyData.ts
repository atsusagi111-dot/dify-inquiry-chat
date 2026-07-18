import type { ExampleQuestion, Message } from '../types/chat';

/** Initial greeting shown when the chat is first opened. */
export const INITIAL_MESSAGE: Message = {
  id: 'initial-ai',
  sender: 'ai',
  text:
    'こんにちは！\n社内問い合わせAIです😊\n\n就業規則や社内ルールについてお答えします。\n\n【質問例】\n・有給休暇は何日ありますか？\n・遅刻した場合のルールを教えてください。\n・試用期間について教えてください。\n\nお気軽にご質問ください。',
  createdAt: Date.now(),
};

/** Tappable suggestion chips shown under the initial greeting. */
export const EXAMPLE_QUESTIONS: ExampleQuestion[] = [
  { label: '有給休暇の日数', text: '有給休暇は何日ありますか？' },
  { label: '遅刻時のルール', text: '遅刻した場合のルールを教えてください。' },
  { label: '試用期間について', text: '試用期間について教えてください。' },
];
