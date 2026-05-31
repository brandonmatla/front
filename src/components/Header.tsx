import { TbBrandGoogleFit } from "react-icons/tb";

export default function Header() {
    return (
        <header className="sticky top-0 z-30 border-b border-white/10 bg-[#020617]/90 backdrop-blur-xl shadow-black/20 shadow-sm">
            <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
                <div className="flex items-center gap-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-3xl bg-gradient-to-br from-cyan-400 to-violet-500 text-black shadow-lg shadow-cyan-500/20">
                        <TbBrandGoogleFit  size={16} />
                    </div>
                    <div>
                        <h2 className="text-sm font-semibold uppercase tracking-[0.3em] text-slate-300">RAG Assistant</h2>
                        <p className="text-xs text-slate-500">Arquitectura de Asistencia RAG</p>
                    </div>
                </div>

                <div className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs text-slate-300 backdrop-blur-sm">
                    Modelo: rag-architecture-v1
                </div>
            </div>
        </header>
    );
}
