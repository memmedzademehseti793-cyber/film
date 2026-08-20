import { Link } from 'react-router-dom';
import apiConfig from '../../api/apiConfig';

const MediaCard = ({ item, type = 'movie' }) => {
  const actualType = item.media_type || type;
  const id = item.id;
  const title = item.title || item.name || 'Unknown';
  const date = item.release_date || item.first_air_date || '';
  const year = date ? date.split('-')[0] : '—';
  const rating = item.vote_average || 0;
  const posterPath = item.poster_path;
  const href = `/${actualType}/${id}`;

  return (
    <Link to={href} className="group block">
      <div className="relative overflow-hidden rounded-2xl bg-gray-100 dark:bg-gray-800 shadow-sm group-hover:shadow-2xl group-hover:shadow-primary-500/10 transition-all duration-500 aspect-[2/3]">
        {posterPath ? (
          <img
            src={apiConfig.w500Image(posterPath)}
            alt={title}
            loading="lazy"
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
            onError={(e) => {
              e.currentTarget.src = 'https://via.placeholder.com/500x750?text=No+Poster';
            }}
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-gray-400 dark:text-gray-600 p-6 text-center">
            <div>
              <svg className="w-16 h-16 mx-auto mb-2 opacity-40" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              <p className="text-xs line-clamp-2">{title}</p>
            </div>
          </div>
        )}

        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4">
          <p className="text-white text-sm font-medium line-clamp-2 mb-1">{title}</p>
          <p className="text-white/70 text-xs">{actualType === 'movie' ? 'Film' : 'Serial'} • {year}</p>
        </div>

        {rating > 0 && (
          <div className="absolute top-3 left-3 px-2 py-1 rounded-lg bg-black/60 backdrop-blur-sm text-yellow-400 text-xs font-bold flex items-center gap-1 shadow-lg">
            <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
            </svg>
            {rating.toFixed(1)}
          </div>
        )}
      </div>

      <div className="mt-3 px-1">
        <h3 className="text-sm font-semibold text-gray-900 dark:text-gray-100 truncate group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">
          {title}
        </h3>
        <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">
          {year}
        </p>
      </div>
    </Link>
  );
};

export default MediaCard;
