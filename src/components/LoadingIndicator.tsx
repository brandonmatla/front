import { useState, useEffect } from "react";
import { FaBrain, FaSpinner } from "react-icons/fa";

export default function LoadingIndicator() {
    const [seconds, setSeconds] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setSeconds(prev => prev + 1);
        }, 1000);
        return () => clearInterval(interval);
    }, []);

    return (
        <div className="flex justify-start items-start gap-4 p-5 rounded-2xl bg-[#1e1f20]/50 border border-zinc-800/40 shadow-lg animate-pulse max-w-3xl">
            <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-cyan-500 via-purple-500 to-pink-500 flex items-center justify-center text-white shadow-md shrink-0">
                <FaBrain className="animate-pulse" size={16} />
            </div>
            <div className="flex-grow space-y-3">
                <div className="flex items-center gap-2">
                    <span className="text-sm font-medium text-zinc-200">
                        Procesando consulta en arquitectura RAG
                    </span>
                    <FaSpinner className="animate-spin text-purple-400" size={12} />
                </div>
                
                <div className="text-xs text-zinc-400 font-mono bg-zinc-900/60 inline-block px-2.5 py-1 rounded-md border border-zinc-800/30">
                    Tiempo transcurrido: <span className="text-purple-400 font-bold">{seconds} s</span>
                </div>

                <div className="space-y-2 pt-1">
                    <div className="h-2 bg-zinc-800/80 rounded w-full"></div>
                    <div className="h-2 bg-zinc-800/80 rounded w-11/12"></div>
                    <div className="h-2 bg-zinc-800/80 rounded w-4/5"></div>
                </div>
            </div>
        </div>
    );
}
