import { FaRobot } from "react-icons/fa";

export default function Sidebar() {

    return (
        <aside className="w-64 bg-[#171717] border-r border-zinc-800 p-4">

            <div className="flex items-center gap-3 mb-6">
                <FaRobot size={22}/>
                <h1 className="font-bold text-lg">
                    RAG Assistant
                </h1>
            </div>

            <button
                className="
                    w-full
                    bg-zinc-800
                    hover:bg-zinc-700
                    rounded-lg
                    p-3
                    text-left
                "
            >
                + Nuevo Chat
            </button>

        </aside>
    );
}