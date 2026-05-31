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
        <div className="p-4 bg-gradient-to-t from-[#131314] via-[#131314] to-transparent">
            <div className="max-w-3xl mx-auto flex flex-col gap-2">
                <div className="relative flex items-end bg-[#1e1f20] border border-zinc-800 rounded-3xl p-2.5 focus-within:border-zinc-700/80 transition-all shadow-md">
                    <textarea
                        ref={textareaRef}
                        rows={1}
                        value={question}
                        onChange={(e) => setQuestion(e.target.value)}
                        onKeyDown={handleKeyDown}
                        placeholder="Pregúntame sobre patrones de diseño RAG, bases de datos vectoriales, etc..."
                        className="flex-1 bg-transparent text-zinc-100 placeholder-zinc-500 outline-none resize-none pl-4 pr-12 py-2.5 text-[15px] leading-relaxed max-h-[200px]"
                        disabled={loading}
                    />

                    <button
                        onClick={handleSend}
                        disabled={!question.trim() || loading}
                        className={`absolute right-4 bottom-4.5 w-9 h-9 rounded-full flex items-center justify-center transition-all ${
                            question.trim() && !loading
                                ? "bg-white text-black hover:scale-105 active:scale-95 cursor-pointer"
                                : "bg-zinc-800 text-zinc-600 cursor-not-allowed"
                        }`}
                    >
                        <FaArrowUp size={14} />
                    </button>
                </div>
                <span className="text-[11px] text-zinc-500 text-center select-none">
                    Asistente RAG de Arquitectura. Las respuestas se generan en base a los documentos técnicos indexados.
                </span>
            </div>
        </div>
    );
}