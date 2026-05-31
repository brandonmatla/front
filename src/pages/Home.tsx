import Header from "../components/Header";
import Chat from "../components/Chat";
import PromptInput from "../components/PromptInput";
import useChat from "../hooks/useChat";

export default function Home() {
    const { messages, loading, sendMessage } = useChat();

    return (
        <div className="relative min-h-screen overflow-hidden bg-[#020617] text-white">
            <div className="pointer-events-none absolute inset-0 overflow-hidden">
                <div className="absolute left-1/2 top-0 h-[420px] w-[420px] -translate-x-1/2 rounded-full bg-cyan-500/20 blur-3xl" />
                <div className="absolute right-0 top-20 h-[360px] w-[360px] rounded-full bg-violet-500/15 blur-3xl" />
                <div className="absolute left-[-120px] bottom-0 h-[380px] w-[380px] rounded-full bg-fuchsia-500/10 blur-3xl" />
            </div>

            <Header />

            <main className="relative z-10 mx-auto max-w-7xl px-6 py-6 sm:py-10">
                <div className="flex h-[calc(100vh-11rem)] flex-col rounded-[2rem] border border-white/10 bg-white/5 p-6 shadow-2xl shadow-black/20 backdrop-blur-xl overflow-hidden">
                    <div className="flex-1 overflow-y-auto rounded-[1.75rem] bg-[#09111f] p-4 shadow-inner shadow-black/20">
                        <Chat messages={messages} loading={loading} />
                    </div>
                    <div className="mt-4">
                        <PromptInput onSend={sendMessage} loading={loading} />
                    </div>
                </div>
            </main>
        </div>
    );
}
