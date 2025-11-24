import { useState } from 'react';
import { Loader2 } from 'lucide-react';
import { useRickAndMortyQuery } from './hooks/useRickAndMortyQuery';
import { CharacterCard } from './components/CharacterCard';
import { Pagination } from './components/Pagination';
import { Filters } from './components/Filters';

function App() {
  const [page, setPage] = useState(1);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('');

  const { loading, error, data } = useRickAndMortyQuery({
    page,
    name: searchTerm,
    status: statusFilter,
  });

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans p-4 md:p-8">
      <div className="max-w-6xl mx-auto space-y-8">
        <div className="text-center space-y-2">
          <h1 className="text-4xl md:text-5xl font-extrabold text-transparent bg-clip-text bg-linear-to-r from-cyan-500 to-blue-600">
            Rick & Morty
          </h1>
          <p className="text-slate-500">Using GraphQL API</p>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 space-y-4">
          <div className="flex flex-col md:flex-row gap-4 items-center">
            <Filters
              searchTerm={searchTerm}
              setSearchTerm={setSearchTerm}
              statusFilter={statusFilter}
              setStatusFilter={setStatusFilter}
              setPage={setPage}
            />

            <Pagination page={page} setPage={setPage} info={data?.characters.info} />
          </div>
        </div>

        {error ? (
          <div className="p-8 bg-red-50 text-red-600 rounded-xl text-center border border-red-100">
            <h3 className="font-bold text-lg mb-2">Oh geez, Rick! An error.</h3>
            <p>{error.message}</p>
          </div>
        ) : loading && !data ? (
          <div className="flex justify-center py-20 text-cyan-600 animate-pulse">
            <Loader2 className="animate-spin" size={48} />
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {data?.characters?.results?.map((char) => (
              <CharacterCard key={char.id} character={char} />
            ))}
            {data?.characters?.results?.length === 0 && (
              <div className="col-span-full text-center py-20 text-slate-400">
                <p className="text-xl">No characters found.</p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default App;