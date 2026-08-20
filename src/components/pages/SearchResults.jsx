import { useMemo } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { useSearchMultiQuery } from '../../store/api/tmdbApi';
import MediaCard from '../common/MediaCard';

const SearchResults = () => {
  const [searchParams] = useSearchParams();
  const q = searchParams.get('q') || '';

  const { data, isLoading, isFetching, isError } = useSearchMultiQuery(
    { query: q, page: 1 },
    { skip: !q }
  );

  const results = useMemo(() => {
    if (!data?.results) return [];
    return data.results.filter((item) => item.media_type === 'movie' || item.media_type === 'tv');
  }, [data]);

  return (
    <main className="min-h-screen py-10">
      <div className="container-custom">
        <header className="mb-8">
          <Link to="/" className="inline-flex items-center gap-1 text-sm text-gray-500 dark:text-gray-400 hover:text-primary-600 dark:hover:text-primary-400 mb-3">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Ana səhifə
          </Link>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-1">
            Axtarış nəticələri
          </h1>
          {q && (
            <p className="text-gray-600 dark:text-gray-300">
              <span className="font-semibold">"{q}"</span> üçün {data?.total_results || 0} nəticə tapıldı
            </p>
          )}
        </header>

        {!q && (
          <div className="text-center py-20 text-gray-500 dark:text-gray-400">
            Axtarış üçün yuxarıdakı input-dan istifadə edin.
          </div>
        )}

        {q && (isLoading || isFetching) && (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {Array.from({ length: 8 }).map((_, i) => (
              <div key={i} className="space-y-3 animate-pulse">
                <div className="aspect-[2/3] bg-gray-200 dark:bg-gray-800 rounded-2xl" />
                <div className="h-4 bg-gray-200 dark:bg-gray-800 rounded w-3/4" />
              </div>
            ))}
          </div>
        )}

        {q && isError && (
          <div className="text-center py-16 text-red-500 dark:text-red-400">
            Axtarış zamanı xəta baş verdi. Yenidən cəhd edin.
          </div>
        )}

        {q && !isLoading && !isFetching && !isError && results.length === 0 && (
          <div className="text-center py-20">
            <div className="text-6xl mb-4">🔍</div>
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
              Heç nə tapılmadı
            </h2>
            <p className="text-gray-500 dark:text-gray-400">
              "{q}" üçün uyğun nəticə yoxdur. Başqa sözlərlə cəhd edin.
            </p>
          </div>
        )}

        {q && !isLoading && !isFetching && !isError && results.length > 0 && (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-5">
            {results.map((item) => (
              <MediaCard key={`${item.media_type}-${item.id}`} item={item} type={item.media_type} />
            ))}
          </div>
        )}
      </div>
    </main>
  );
};

export default SearchResults;
