import { TbBrandGoogleFit } from "react-icons/tb";

export default function Header() {
    return (
        <header className="sticky top-0 z-30 border-b border-gray-200 bg-white/95 backdrop-blur-sm">
            <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3">
                <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-500 text-white shadow-sm">
                        <TbBrandGoogleFit size={16} />
                    </div>
                    <div>
                        <h2 className="text-sm font-semibold text-gray-900">RAG Assistant</h2>
                        <p className="text-xs text-gray-600">Arquitectura RAG</p>
                    </div>
                </div>

                <div className="rounded-full border border-gray-300 bg-gray-50 px-3 py-1.5 text-xs text-gray-700">
                    Modelo: rag-architecture-v1
                </div>
            </div>
        </header>
    );
}
