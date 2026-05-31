import { useEffect, useRef } from "react";
import Message from "./Message";
import type { Message as MessageType } from "../types/Message";

type Props = {
    messages: MessageType[];
    loading: boolean;
};

export default function Chat({ messages, loading }: Props) {
    const messagesEndRef = useRef<HTMLDivElement>(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages.length, loading]);

    return (
        <div className="flex-1 overflow-y-auto px-6 py-6 space-y-6 scrollbar-thin scrollbar-thumb-zinc-800 scrollbar-track-transparent">
            {messages.map(message => (
                <Message
                    key={message.id}
                    message={message}
                />
            ))}

            <div ref={messagesEndRef} />
        </div>
    );
}