import Sidebar from "../components/Sidebar";
import Header from "../components/Header";
import Chat from "../components/Chat";
import PromptInput from "../components/PromptInput";
import useChat from "../hooks/useChat";

export default function Home() {

    const {
        messages,
        loading,
        sendMessage
    } = useChat();

    return (
        <div className="h-screen flex bg-[#212121] text-white">

            <Sidebar />

            <div className="flex-1 flex flex-col">

                <Header />

                <Chat messages={messages} />

                <PromptInput
                    onSend={sendMessage}
                    loading={loading}
                />

            </div>

        </div>
    );
}