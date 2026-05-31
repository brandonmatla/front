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
        <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-blue-500 text-white shadow-md animate-pulse max-w-fit">
            <div className="w-5 h-5 rounded-full bg-white/30 flex items-center justify-center">
                <FaBrain className="animate-pulse" size={12} />
            </div>
            <span className="text-xs font-medium">
                Procesando...
            </span>
            <FaSpinner className="animate-spin" size={10} />
            <div className="text-xs font-mono ml-1 opacity-90">
                {seconds}s
            </div>
        </div>
    );
}
