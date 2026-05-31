import ReactMarkdown from "react-markdown";
import { FaBrain, FaUser } from "react-icons/fa";
import type { Message as MessageType } from "../types/Message";

type Props = {
    message: MessageType;
};

export default function Message({ message }: Props) {
    const isUser = message.role === "user";

    return (
        <div className={`flex gap-4 ${isUser ? "flex-row-reverse" : "flex-row"} w-full max-w-4xl mx-auto py-2`}>
            {/* Avatar */}
            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-white shrink-0 shadow-sm ${
                isUser 
                    ? "bg-zinc-700 border border-zinc-600" 
                    : "bg-gradient-to-tr from-blue-500 via-purple-500 to-pink-500"
            }`}>
                {isUser ? <FaUser size={12} /> : <FaBrain size={12} />}
            </div>

            {/* Bubble */}
            <div className={`flex-grow p-5 rounded-2xl shadow-sm border ${
                isUser 
                    ? "bg-[#2f2f2f] border-zinc-700/40 text-zinc-100 max-w-[85%] self-end" 
                    : "bg-[#1e1f20]/40 border-zinc-800/40 text-zinc-300 max-w-full"
            }`}>
                <ReactMarkdown
                    components={{
                        h1: ({ ...props }) => <h1 className="text-xl font-bold text-zinc-100 mt-4 mb-2" {...props} />,
                        h2: ({ ...props }) => <h2 className="text-lg font-bold text-zinc-200 mt-3 mb-1" {...props} />,
                        h3: ({ ...props }) => <h3 className="text-base font-semibold text-zinc-300 mt-2 mb-1" {...props} />,
                        p: ({ ...props }) => <p className="text-zinc-300 leading-relaxed mb-3 last:mb-0" {...props} />,
                        ul: ({ ...props }) => <ul className="list-disc list-inside space-y-1.5 mb-3 text-zinc-300" {...props} />,
                        ol: ({ ...props }) => <ol className="list-decimal list-inside space-y-1.5 mb-3 text-zinc-300" {...props} />,
                        li: ({ ...props }) => <li className="ml-2 text-zinc-300" {...props} />,
                        code: ({ className, children, ...props }: any) => {
                            const isInline = !className || !children?.toString().includes('\n');
                            return isInline ? (
                                <code className="bg-zinc-850 text-purple-300 px-1.5 py-0.5 rounded text-sm font-mono border border-zinc-700/40" {...props}>
                                    {children}
                                </code>
                            ) : (
                                <pre className="bg-[#0f0f11] border border-zinc-800/80 p-4 rounded-xl overflow-x-auto my-4 text-sm font-mono text-zinc-300 shadow-inner">
                                    <code className={className} {...props}>
                                        {children}
                                    </code>
                                </pre>
                            );
                        },
                        table: ({ ...props }) => (
                            <div className="overflow-x-auto my-4 rounded-xl border border-zinc-800">
                                <table className="min-w-full border-collapse divide-y divide-zinc-800" {...props} />
                            </div>
                        ),
                        thead: ({ ...props }) => <thead className="bg-zinc-900/80 text-zinc-200 font-semibold" {...props} />,
                        tbody: ({ ...props }) => <tbody className="divide-y divide-zinc-800 bg-zinc-950/20 text-zinc-300" {...props} />,
                        tr: ({ ...props }) => <tr className="hover:bg-zinc-800/20 transition-colors" {...props} />,
                        th: ({ ...props }) => <th className="px-4 py-2.5 text-left text-sm font-semibold border-r border-zinc-800 last:border-r-0" {...props} />,
                        td: ({ ...props }) => <td className="px-4 py-2.5 text-sm border-r border-zinc-800 last:border-r-0" {...props} />,
                    }}
                >
                    {message.content}
                </ReactMarkdown>

                {!isUser && message.duration !== undefined && (
                    <div className="mt-4 pt-3 border-t border-zinc-800/40 flex items-center gap-1.5 text-[11px] text-zinc-500 font-mono select-none">
                        <span className="w-1 h-1 rounded-full bg-zinc-600 animate-pulse"></span>
                        <span>Respuesta generada en {message.duration} {message.duration === 1 ? 'segundo' : 'segundos'}</span>
                    </div>
                )}
            </div>
        </div>
    );
}