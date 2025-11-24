import { ChevronLeft, ChevronRight } from 'lucide-react';
import type { Info } from '../types/types';

interface PaginationProps {
    page: number;
    setPage: React.Dispatch<React.SetStateAction<number>>;
    info?: Info;
}

export function Pagination({ page, setPage, info }: PaginationProps) {
    return (
        <div className="flex items-center gap-4 bg-slate-50 p-2 rounded-xl border border-slate-200">
            <button
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                disabled={page === 1}
                className="p-2 hover:bg-white hover:shadow-sm rounded-lg disabled:opacity-30 disabled:hover:bg-transparent disabled:hover:shadow-none transition-all"
            >
                <ChevronLeft size={20} />
            </button>
            <span className="font-mono text-sm font-bold min-w-[80px] text-center">
                Page {page} {info && `/ ${info.pages}`}
            </span>
            <button
                onClick={() => setPage((p) => p + 1)}
                disabled={!info?.next}
                className="p-2 hover:bg-white hover:shadow-sm rounded-lg disabled:opacity-30 disabled:hover:bg-transparent disabled:hover:shadow-none transition-all"
            >
                <ChevronRight size={20} />
            </button>
        </div>
    );
}
