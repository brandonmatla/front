export interface Message {
    id: number;
    role: "user" | "assistant";
    content: string;
    duration?: number;
}