import Header from "../components/Header";
import Chat from "../components/Chat";
import PromptInput from "../components/PromptInput";
import LoadingIndicator from "../components/LoadingIndicator";
import useChat from "../hooks/useChat";

export default function Home() {
    const { messages, loading, sendMessage } = useChat();
    const userMessageCount = messages.filter(m => m.role === "user").length;

    return (
        <div className="relative min-h-screen overflow-hidden bg-white text-gray-900">

            <Header />

            <main className="relative z-10 mx-auto max-w-5xl px-4 py-6 sm:py-8">
                <div className="flex h-[calc(100vh-11rem)] flex-col rounded-2xl border border-gray-200 bg-white p-4 shadow-sm overflow-hidden">
                    <div className="flex-1 overflow-y-auto rounded-xl bg-gray-50 p-4 shadow-inner shadow-gray-100">
                        <Chat messages={messages} loading={loading} />
                    </div>
                    <div className="relative mt-4">
                        {loading && <div className="absolute bottom-full mb-2 left-0 right-0"><LoadingIndicator key={userMessageCount} /></div>}
                        <PromptInput onSend={sendMessage} loading={loading} />
                    </div>
                </div>
            </main>
        </div>
    );
}
