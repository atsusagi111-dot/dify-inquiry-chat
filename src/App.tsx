import { ChatArea } from './components/ChatArea';
import { ChatInput } from './components/ChatInput';
import { Header } from './components/Header';
import { useChat } from './hooks/useChat';

function App() {
  const { messages, isResponding, exampleQuestions, sendMessage, resetChat } = useChat();

  return (
    <div className="flex h-[100dvh] flex-col bg-gradient-to-b from-pastel-50 via-pastel-100 to-pastel-50">
      <Header onReset={resetChat} />
      <ChatArea
        messages={messages}
        isResponding={isResponding}
        exampleQuestions={exampleQuestions}
        onSelectExample={sendMessage}
      />
      <ChatInput onSend={sendMessage} disabled={isResponding} />
    </div>
  );
}

export default App;
