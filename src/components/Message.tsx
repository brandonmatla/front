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
                    ? "bg-gray-400 border border-gray-400" 
                    : "bg-gradient-to-tr from-blue-500 via-purple-500 to-pink-500"
            }`}>
                {isUser ? <FaUser size={12} /> : <FaBrain size={12} />}
            </div>

            {/* Bubble */}
            <div className={`flex-grow p-5 rounded-2xl shadow-sm border ${
                isUser 
                    ? "bg-blue-50 border-blue-200 text-gray-900 max-w-[85%] self-end" 
                    : "bg-gray-50 border-gray-200 text-gray-800 max-w-full"
            }`}>
                <ReactMarkdown
                    components={{
                        h1: ({ ...props }) => <h1 className="text-xl font-bold text-gray-900 mt-4 mb-2" {...props} />,
                        h2: ({ ...props }) => <h2 className="text-lg font-bold text-gray-800 mt-3 mb-1" {...props} />,
                        h3: ({ ...props }) => <h3 className="text-base font-semibold text-gray-700 mt-2 mb-1" {...props} />,
                        p: ({ ...props }) => <p className="text-gray-700 leading-relaxed mb-3 last:mb-0" {...props} />,
                        ul: ({ ...props }) => <ul className="list-disc list-inside space-y-1.5 mb-3 text-gray-700" {...props} />,
                        ol: ({ ...props }) => <ol className="list-decimal list-inside space-y-1.5 mb-3 text-gray-700" {...props} />,
                        li: ({ ...props }) => <li className="ml-2 text-gray-700" {...props} />,
                        code: ({ className, children, ...props }: any) => {
                            const isInline = !className || !children?.toString().includes('\n');
                            return isInline ? (
                                <code className="bg-gray-200 text-purple-700 px-1.5 py-0.5 rounded text-sm font-mono border border-gray-300" {...props}>
                                    {children}
                                </code>
                            ) : (
                                <pre className="bg-gray-100 border border-gray-300 p-4 rounded-xl overflow-x-auto my-4 text-sm font-mono text-gray-800 shadow-inner">
                                    <code className={className} {...props}>
                                        {children}
                                    </code>
                                </pre>
                            );
                        },
                        table: ({ ...props }) => (
                            <div className="overflow-x-auto my-4 rounded-xl border border-gray-300">
                                <table className="min-w-full border-collapse divide-y divide-gray-300" {...props} />
                            </div>
                        ),
                        thead: ({ ...props }) => <thead className="bg-gray-200 text-gray-900 font-semibold" {...props} />,
                        tbody: ({ ...props }) => <tbody className="divide-y divide-gray-300 bg-white text-gray-700" {...props} />,
                        tr: ({ ...props }) => <tr className="hover:bg-gray-100 transition-colors" {...props} />,
                        th: ({ ...props }) => <th className="px-4 py-2.5 text-left text-sm font-semibold border-r border-gray-300 last:border-r-0" {...props} />,
                        td: ({ ...props }) => <td className="px-4 py-2.5 text-sm border-r border-gray-300 last:border-r-0" {...props} />,
                    }}
                >
                    {message.content}
                </ReactMarkdown>

                {!isUser && message.duration !== undefined && (
                    <div className="mt-4 pt-3 border-t border-gray-300 flex items-center gap-1.5 text-[11px] text-gray-600 font-mono select-none">
                        <span className="w-1 h-1 rounded-full bg-gray-400 animate-pulse"></span>
                        <span>Respuesta generada en {message.duration} {message.duration === 1 ? 'segundo' : 'segundos'}</span>
                    </div>
                )}
            </div>
        </div>
    );
}