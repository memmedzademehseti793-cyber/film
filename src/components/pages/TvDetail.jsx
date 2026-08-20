import { useParams, Link } from 'react-router-dom';
import { useGetTvDetailsQuery } from '../../store/api/tmdbApi';
import apiConfig from '../../api/apiConfig';

const SkeletonDetail = () => (
  <div className="animate-pulse">
    <div className="h-96 md:h-[500px] bg-gray-200 dark:bg-gray-800" />
    <div className="container-custom -mt-40">
      <div className="flex flex-col md:flex-row gap-8">
        <div className="w-64 aspect-[2/3] bg-gray-200 dark:bg-gray-800 rounded-2xl shadow-2xl flex-shrink-0" />
        <div className="flex-1 space-y-4 pt-24 md:pt-0">
          <div className="h-10 bg-gray-200 dark:bg-gray-800 rounded w-3/4" />
          <div className="h-5 bg-gray-200 dark:bg-gray-800 rounded w-1/2" />
          <div className="flex gap-2">
            {[1,2,3].map(i=><div key={i} className="h-8 w-20 bg-gray-200 dark:bg-gray-800 rounded-full" />)}
          </div>
          <div className="h-32 bg-gray-200 dark:bg-gray-800 rounded-xl" />
        </div>
      </div>
    </div>
  </div>
);

const TvDetail = () => {
  const { id } = useParams();
  const { data: tv, isLoading, isError } = useGetTvDetailsQuery(id);

  if (isLoading) return <SkeletonDetail />;
  if (isError || !tv) {
    return (
      <div className="container-custom py-20 text-center">
        <h2 className="text-2xl font-bold mb-4">Serial tapılmadı</h2>
        <Link to="/" className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-primary-600 text-white hover:bg-primary-700 transition-colors">
          Ana səhifəyə qayıt
        </Link>
      </div>
    );
  }

  const cast = tv.credits?.cast?.slice(0, 12) || [];
  const genres = tv.genres || [];
  const date = tv.first_air_date ? new Date(tv.first_air_date).toLocaleDateString('az-AZ', { day: '2-digit', month: 'long', year: 'numeric' }) : '—';
  const lastDate = tv.last_air_date ? new Date(tv.last_air_date).toLocaleDateString('az-AZ', { day: '2-digit', month: 'long', year: 'numeric' }) : null;
  const rating = tv.vote_average ? tv.vote_average.toFixed(1) : 'N/A';
  const seasons = tv.number_of_seasons || 0;
  const episodes = tv.number_of_episodes || 0;
  const createdBy = tv.created_by || [];

  return (
    <main className="min-h-screen">
      <div className="relative h-80 md:h-[500px] overflow-hidden">
        {tv.backdrop_path ? (
          <img
            src={apiConfig.originalImage(tv.backdrop_path)}
            alt={tv.name}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-gray-700 to-gray-900" />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-gray-50 via-gray-50/60 to-transparent dark:from-gray-950 dark:via-gray-950/60" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/40 via-transparent to-black/20" />
      </div>

      <div className="container-custom -mt-48 md:-mt-56 relative">
        <div className="flex flex-col md:flex-row gap-8">
          <div className="w-full max-w-xs md:w-72 aspect-[2/3] flex-shrink-0">
            <div className="w-full h-full rounded-2xl shadow-2xl overflow-hidden bg-gray-100 dark:bg-gray-800 ring-4 ring-white dark:ring-gray-950">
              {tv.poster_path ? (
                <img
                  src={apiConfig.w500Image(tv.poster_path)}
                  alt={tv.name}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-gray-400">Poster yoxdur</div>
              )}
            </div>
          </div>

          <div className="flex-1 pt-4 md:pt-32">
            <div className="flex items-start gap-4 mb-3">
              <h1 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-gray-900 dark:text-white leading-tight">
                {tv.name}
              </h1>
              {tv.tagline && (
                <span className="text-sm italic text-gray-500 dark:text-gray-400 pt-4">" {tv.tagline} "</span>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-4 text-sm text-gray-600 dark:text-gray-300 mb-5">
              <span className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-400 font-semibold">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
                {rating}/10
              </span>
              <span className="flex items-center gap-1.5">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
                {date} {lastDate && `— ${lastDate}`}
              </span>
              <span className="flex items-center gap-1.5">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 4v16M17 4v16M3 8h4m10 0h4M3 12h18M3 16h4m10 0h4M4 20h16a1 1 0 001-1V5a1 1 0 00-1-1H4a1 1 0 00-1 1v14a1 1 0 001 1z" />
                </svg>
                {seasons} Mövsüm • {episodes} Bölüm
              </span>
              {tv.status && (
                <span className="px-2.5 py-1 rounded bg-gray-100 dark:bg-gray-800 text-xs font-medium">
                  {tv.status}
                </span>
              )}
            </div>

            {createdBy.length > 0 && (
              <div className="mb-4 text-sm text-gray-600 dark:text-gray-300">
                <span className="font-medium text-gray-900 dark:text-white">Yaradıcı:</span>{' '}
                {createdBy.map((c, i) => <span key={c.id}>{c.name}{i < createdBy.length - 1 ? ', ' : ''}</span>)}
              </div>
            )}

            {genres.length > 0 && (
              <div className="flex flex-wrap gap-2 mb-6">
                {genres.map((g) => (
                  <span
                    key={g.id}
                    className="px-3 py-1.5 rounded-full bg-primary-50 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 text-xs font-semibold border border-primary-100 dark:border-primary-900/50"
                  >
                    {g.name}
                  </span>
                ))}
              </div>
            )}

            <section className="mb-8">
              <h2 className="text-lg font-bold text-gray-900 dark:text-white mb-2">Haqqında</h2>
              <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                {tv.overview || 'Haqqında məlumat yoxdur.'}
              </p>
            </section>

            {cast.length > 0 && (
              <section>
                <h2 className="text-lg font-bold text-gray-900 dark:text-white mb-4">Aktyor Heyəti</h2>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
                  {cast.map((actor) => (
                    <div key={actor.credit_id} className="text-center group">
                      <div className="w-20 h-20 mx-auto mb-2 rounded-full overflow-hidden ring-2 ring-transparent group-hover:ring-primary-500 transition-all bg-gray-100 dark:bg-gray-800">
                        {actor.profile_path ? (
                          <img
                            src={apiConfig.w500Image(actor.profile_path)}
                            alt={actor.name}
                            className="w-full h-full object-cover"
                            onError={(e)=>(e.currentTarget.style.display='none')}
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center text-gray-400 text-xl font-bold">
                            {actor.name?.[0] || '?'}
                          </div>
                        )}
                      </div>
                      <p className="text-xs font-semibold text-gray-900 dark:text-white line-clamp-1">
                        {actor.name}
                      </p>
                      <p className="text-xs text-gray-500 dark:text-gray-400 line-clamp-1">
                        {actor.character}
                      </p>
                    </div>
                  ))}
                </div>
              </section>
            )}
          </div>
        </div>
      </div>
    </main>
  );
};

export default TvDetail;
