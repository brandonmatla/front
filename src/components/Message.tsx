import ReactMarkdown from "react-markdown";

type Props = {
    message: {
        role: "user" | "assistant";
        content: string;
    };
};

export default function Message({ message }: Props) {

    const isUser = message.role === "user";

    return (
        <div
            className={`
                flex
                ${isUser ? "justify-end" : "justify-start"}
            `}
        >
            <div
                className={`
                    max-w-3xl
                    p-4
                    rounded-xl
                    whitespace-pre-wrap
                    ${
                        isUser
                            ? "bg-[#303030]"
                            : "bg-[#212121]"
                    }
                `}
            >
                <ReactMarkdown>
                    {message.content}
                </ReactMarkdown>
            </div>
        </div>
    );
}