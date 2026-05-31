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

        const startTime = Date.now();

        try {

            const response = await askQuestion(question);
            const duration = Math.max(1, Math.round((Date.now() - startTime) / 1000));

            const assistantMessage: Message = {
                id: Date.now() + 1,
                role: "assistant",
                content:
                    typeof response === "string"
                        ? response
                        : JSON.stringify(response),
                duration: duration
            };

            setMessages(prev => [...prev, assistantMessage]);

        } catch(error) {

            console.error(error);
            const duration = Math.max(1, Math.round((Date.now() - startTime) / 1000));

            setMessages(prev => [
                ...prev,
                {
                    id: Date.now(),
                    role: "assistant",
                    content: "Error al consultar la API",
                    duration: duration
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