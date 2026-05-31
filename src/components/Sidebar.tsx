import { FaTimes, FaBrain } from "react-icons/fa";

type Props = {
    isOpen: boolean;
    onToggle: () => void;
};

export default function Sidebar({ isOpen, onToggle }: Props) {
    return (
        <>
            {/* Backdrop overlay for mobile when sidebar is open */}
            {isOpen && (
                <div 
                    className="fixed inset-0 bg-black/50 z-40 md:hidden"
                    onClick={onToggle}
                />
            )}

            <aside 
                className={`
                    fixed md:relative top-0 bottom-0 left-0 z-50
                    w-68 bg-[#1e1f20] border-r border-zinc-800/60 p-4
                    flex flex-col transition-all duration-300 ease-in-out shrink-0 h-full
                    ${isOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0 md:w-0 md:p-0 md:border-r-0 overflow-hidden"}
                `}
            >
                <div className="flex flex-col flex-1 min-h-0">
                    {/* Header Sidebar */}
                    <div className="flex items-center justify-between gap-3 mb-6">
                        <div className="flex items-center gap-3">
                            <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-cyan-500 via-purple-500 to-pink-500 flex items-center justify-center text-white shadow">
                                <FaBrain size={14} />
                            </div>
                            <span className="font-semibold text-[15px] text-zinc-100 tracking-wide">
                                RAG Assistant
                            </span>
                        </div>
                        {/* Close button for mobile / tablet */}
                        <button 
                            onClick={onToggle}
                            className="md:hidden p-1.5 rounded-lg hover:bg-zinc-800 text-zinc-400 hover:text-zinc-200 transition-colors cursor-pointer"
                        >
                            <FaTimes size={14} />
                        </button>
                    </div>
                </div>
            </aside>
        </>
    );
}