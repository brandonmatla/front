import { useState, useRef, useEffect } from "react";
import type { KeyboardEvent } from "react";
import { FaArrowUp } from "react-icons/fa";

type Props = {
    onSend: (question: string) => void;
    loading: boolean;
};

export default function PromptInput({ onSend, loading }: Props) {
    const [question, setQuestion] = useState("");
    const textareaRef = useRef<HTMLTextAreaElement>(null);

    // Auto-resize height of textarea
    useEffect(() => {
        if (textareaRef.current) {
            textareaRef.current.style.height = "auto";
            textareaRef.current.style.height = `${Math.min(textareaRef.current.scrollHeight, 200)}px`;
        }
    }, [question]);

    const handleSend = () => {
        if (!question.trim() || loading) return;
        onSend(question.trim());
        setQuestion("");
        if (textareaRef.current) {
            textareaRef.current.style.height = "auto";
        }
    };

    const handleKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
        if (e.key === "Enter" && !e.shiftKey) {
            e.preventDefault();
            handleSend();
        }
    };

    return (
        <div className="flex flex-col gap-2">
            <div className="relative flex items-end bg-white border border-gray-300 rounded-2xl p-2 focus-within:border-blue-400 focus-within:shadow-sm transition-all">
                <textarea
                    ref={textareaRef}
                    rows={1}
                    value={question}
                    onChange={(e) => setQuestion(e.target.value)}
                    onKeyDown={handleKeyDown}
                    placeholder="Pregúntame sobre RAG..."
                    className="flex-1 bg-transparent text-gray-900 placeholder-gray-500 outline-none resize-none pl-4 pr-12 py-2.5 text-[15px] leading-relaxed max-h-[200px]"
                    disabled={loading}
                />

                <button
                    onClick={handleSend}
                    disabled={!question.trim() || loading}
                    className={`absolute right-3 bottom-3 w-8 h-8 rounded-full flex items-center justify-center transition-all ${
                        question.trim() && !loading
                            ? "bg-blue-500 text-white hover:bg-blue-600 active:scale-95 cursor-pointer"
                            : "bg-gray-300 text-gray-600 cursor-not-allowed"
                    }`}
                >
                    <FaArrowUp size={14} />
                </button>
            </div>
        </div>
    );
}