import { useState } from "react";

type Props = {
    onSend: (question: string) => void;
    loading: boolean;
};

export default function PromptInput({
    onSend,
    loading
}: Props) {

    const [question, setQuestion] =
        useState("");

    const handleSend = () => {

        if (!question.trim()) return;

        onSend(question);

        setQuestion("");
    };

    return (
        <div className="p-4 border-t border-zinc-800">

            <div
                className="
                    max-w-4xl
                    mx-auto
                    flex
                    gap-2
                "
            >
                <input
                    value={question}
                    onChange={(e) =>
                        setQuestion(e.target.value)
                    }
                    placeholder="Pregunta algo..."
                    className="
                        flex-1
                        bg-[#303030]
                        rounded-xl
                        p-4
                        outline-none
                    "
                />

                <button
                    onClick={handleSend}
                    disabled={loading}
                    className="
                        px-5
                        rounded-xl
                        bg-white
                        text-black
                        font-bold
                    "
                >
                    Enviar
                </button>
            </div>

        </div>
    );
}