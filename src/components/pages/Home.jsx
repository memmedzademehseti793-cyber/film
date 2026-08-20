import { useGetTrendingMoviesQuery, useGetTrendingTvQuery, useGetPopularMoviesQuery, useGetPopularTvQuery } from '../../store/api/tmdbApi';
import MediaSlider from '../common/MediaSlider';

const SkeletonSlider = () => (
  <div className="py-10">
    <div className="container-custom">
      <div className="h-8 w-64 bg-gray-200 dark:bg-gray-800 rounded-lg animate-pulse mb-6" />
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {Array.from({ length: 8 }).map((_, i) => (
          <div key={i} className="space-y-3">
            <div className="aspect-[2/3] bg-gray-200 dark:bg-gray-800 rounded-2xl animate-pulse" />
            <div className="h-4 bg-gray-200 dark:bg-gray-800 rounded w-3/4 animate-pulse" />
            <div className="h-3 bg-gray-200 dark:bg-gray-800 rounded w-1/2 animate-pulse" />
          </div>
        ))}
      </div>
    </div>
  </div>
);

const Home = () => {
  const { data: trendingMovies, isLoading: trendingMoviesLoading } = useGetTrendingMoviesQuery('week');
  const { data: trendingTv, isLoading: trendingTvLoading } = useGetTrendingTvQuery('week');
  const { data: popularMovies, isLoading: popularMoviesLoading } = useGetPopularMoviesQuery(1);
  const { data: popularTv, isLoading: popularTvLoading } = useGetPopularTvQuery(1);

  return (
    <main className="min-h-screen">
      <section className="relative py-16 md:py-24 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary-50 via-indigo-50 to-purple-50 dark:from-gray-900 dark:via-gray-900 dark:to-gray-950" />
        <div className="absolute inset-0 opacity-30 dark:opacity-20" style={{
          backgroundImage: 'radial-gradient(circle at 20% 20%, rgba(59,130,246,0.3), transparent 40%), radial-gradient(circle at 80% 80%, rgba(139,92,246,0.3), transparent 40%)'
        }} />
        <div className="relative container-custom">
          <div className="max-w-3xl">
            <span className="inline-block px-4 py-1.5 rounded-full bg-primary-100 dark:bg-primary-900/50 text-primary-700 dark:text-primary-300 text-sm font-medium mb-4">
              🎬 TMDB API ilə
            </span>
            <h1 className="text-4xl md:text-6xl font-extrabold text-gray-900 dark:text-white leading-tight">
              Minlərlə film və serial{' '}
              <span className="bg-gradient-to-r from-primary-600 to-indigo-600 dark:from-primary-400 dark:to-indigo-400 bg-clip-text text-transparent">
                bir yerdə!
              </span>
            </h1>
            <p className="mt-6 text-lg text-gray-600 dark:text-gray-300 max-w-2xl">
              Populyar, trend və sevilən kinoları kəşf edin. Sevimli filmləriniz və seriallərınız haqqında ətraflı məlumat əldə edin.
            </p>
          </div>
        </div>
      </section>

      {trendingMoviesLoading ? <SkeletonSlider /> : (
        <MediaSlider
          title="Trend Filmlər"
          subtitle="Bu həftə ən çox izlənənlər"
          items={trendingMovies?.results || []}
          type="movie"
        />
      )}

      {trendingTvLoading ? <SkeletonSlider /> : (
        <MediaSlider
          title="Trend Seriallar"
          subtitle="Bu həftə ən çox izlənənlər"
          items={trendingTv?.results || []}
          type="tv"
        />
      )}

      {popularMoviesLoading ? <SkeletonSlider /> : (
        <MediaSlider
          title="Məşhur Filmlər"
          subtitle="İzləyicilər tərəfindən yüksək qiymətləndirilənlər"
          items={popularMovies?.results || []}
          type="movie"
        />
      )}

      {popularTvLoading ? <SkeletonSlider /> : (
        <MediaSlider
          title="Məşhur Seriallar"
          subtitle="İzləyicilər tərəfindən yüksək qiymətləndirilənlər"
          items={popularTv?.results || []}
          type="tv"
        />
      )}
    </main>
  );
};

export default Home;
