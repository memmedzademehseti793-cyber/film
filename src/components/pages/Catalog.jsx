import { useGetPopularMoviesQuery } from '../../store/api/tmdbApi';
import MediaCard from '../common/MediaCard';

const Catalog = () => {
  const { data, isLoading } = useGetPopularMoviesQuery(1);
  const items = data?.results || [];

  return (
    <main className="min-h-screen py-10">
      <div className="container-custom">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-8">Bütün Filmlər</h1>
        {isLoading ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-5">
            {Array.from({ length: 12 }).map((_, i) => (
              <div key={i} className="space-y-3 animate-pulse">
                <div className="aspect-[2/3] bg-gray-200 dark:bg-gray-800 rounded-2xl" />
                <div className="h-4 bg-gray-200 dark:bg-gray-800 rounded w-3/4" />
              </div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-5">
            {items.map((item) => (
              <MediaCard key={item.id} item={item} type="movie" />
            ))}
          </div>
        )}
      </div>
    </main>
  );
};

export default Catalog;
