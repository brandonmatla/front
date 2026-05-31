import axios from "axios";

const API_URL = "http://localhost:8082/rag/ask";

export async function askQuestion(question: string) {

    const response = await axios.post(API_URL, {
        question
    });

    return response.data;
}