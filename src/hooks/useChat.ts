import { useState } from "react";
import { askQuestion } from "../services/ragService";
import type { Message } from "../types/Message";

export default function useChat() {

    const [messages, setMessages] = useState<Message[]>([]);
    const [loading, setLoading] = useState(false);

    const sendMessage = async (question: string) => {

        if (!question.trim()) return;

        const userMessage: Message = {
            id: Date.now(),
            role: "user",
            content: question
        };

        setMessages(prev => [...prev, userMessage]);

        setLoading(true);

        try {

            const response = await askQuestion(question);

            const assistantMessage: Message = {
                id: Date.now() + 1,
                role: "assistant",
                content:
                    typeof response === "string"
                        ? response
                        : JSON.stringify(response)
            };

            setMessages(prev => [...prev, assistantMessage]);

        } catch(error) {

    console.error(error);

    setMessages(prev => [
        ...prev,
        {
            id: Date.now(),
            role: "assistant",
            content:
                "Error al consultar la API"
        }
    ]);
}

        setLoading(false);
    };

    return {
        messages,
        loading,
        sendMessage
    };
}