import Message from "./Message";

type Props = {
    messages: {
        id: number;
        role: "user" | "assistant";
        content: string;
    }[];
};

export default function Chat({ messages }: Props) {

    return (
        <div
            className="
                flex-1
                overflow-y-auto
                px-6
                py-10
                space-y-6
            "
        >
            {messages.map(message => (
                <Message
                    key={message.id}
                    message={message}
                />
            ))}
        </div>
    );
}