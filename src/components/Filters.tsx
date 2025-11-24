import { Search } from 'lucide-react';

interface FiltersProps {
    searchTerm: string;
    setSearchTerm: (term: string) => void;
    statusFilter: string;
    setStatusFilter: (status: string) => void;
    setPage: (page: number) => void;
}

export function Filters({
    searchTerm,
    setSearchTerm,
    statusFilter,
    setStatusFilter,
    setPage,
}: FiltersProps) {
    const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
        setSearchTerm(e.target.value);
        setPage(1);
    };

    const handleStatusChange = (status: string) => {
        setStatusFilter(statusFilter === status ? '' : status);
        setPage(1);
    };

    return (
        <div className="bg-white p-6 rounded-2xl flex-1 space-y-4">
            <div className="flex flex-col md:flex-row gap-4 justify-between items-center">
                <div className="relative w-full md:max-w-md">
                    <Search
                        className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                        size={20}
                    />
                    <input
                        type="text"
                        placeholder="Search characters (e.g. Rick)..."
                        value={searchTerm}
                        onChange={handleSearch}
                        className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-cyan-500 focus:outline-none transition-all"
                    />
                </div>

            </div>

            <div className="flex flex-wrap gap-2 pt-2 border-t border-slate-100">
                {['Alive', 'Dead', 'unknown'].map((status) => (
                    <button
                        key={status}
                        onClick={() => handleStatusChange(status)}
                        className={`px-4 py-1.5 rounded-full text-sm font-medium transition-colors border ${statusFilter === status
                            ? 'bg-cyan-100 text-cyan-700 border-cyan-200'
                            : 'bg-white text-slate-600 border-slate-200 hover:border-cyan-300'
                            }`}
                    >
                        {status}
                    </button>
                ))}
                {statusFilter && (
                    <button
                        onClick={() => setStatusFilter('')}
                        className="text-xs text-slate-400 hover:text-red-500 underline ml-2"
                    >
                        Clear Filters
                    </button>
                )}
            </div>
        </div>
    );
}
