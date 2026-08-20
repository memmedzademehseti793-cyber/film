import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';
import useDebounce from '../../hooks/useDebounce';
import { useLazySearchMultiQuery } from '../../store/api/tmdbApi';
import { setQuery, clearQuery, closeDropdown } from '../../store/slices/searchSlice';
import apiConfig from '../../api/apiConfig';

const SearchDropdown = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const query = useSelector((state) => state.search.query);
  const dropdownOpen = useSelector((state) => state.search.dropdownOpen);
  const debouncedQuery = useDebounce(query, 500);
  const [trigger, { data, isFetching }] = useLazySearchMultiQuery();

  useEffect(() => {
    if (debouncedQuery.trim().length > 0) {
      trigger({ query: debouncedQuery });
    }
  }, [debouncedQuery, trigger]);

  const handleChange = (e) => {
    dispatch(setQuery(e.target.value));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (query.trim()) {
      navigate(`/search?q=${encodeURIComponent(query.trim())}`);
      dispatch(closeDropdown());
    }
  };

  const handleItemClick = () => {
    dispatch(closeDropdown());
    dispatch(clearQuery());
  };

  const results = data?.results?.slice(0, 6) || [];

  const getMediaType = (item) => {
    if (item.media_type === 'movie' || item.title) return { type: 'movie', label: 'Film', id: item.id };
    if (item.media_type === 'tv' || item.name) return { type: 'tv', label: 'Serial', id: item.id };
    return { type: 'movie', label: 'Film', id: item.id };
  };

  return (
    <div className="relative w-full max-w-md mx-4" onMouseLeave={() => dispatch(closeDropdown())}>
      <form onSubmit={handleSubmit} className="relative">
        <div className="relative">
          <input
            type="text"
            value={query}
            onChange={handleChange}
            onFocus={() => query.length > 0 && dispatch({ type: 'search/openDropdown' })}
            placeholder="Film, serial axtar..."
            className="w-full pl-10 pr-10 py-2 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all text-sm"
          />
          <svg
            className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          {query && (
            <button
              type="button"
              onClick={() => dispatch(clearQuery())}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-200"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          )}
        </div>
      </form>

      {dropdownOpen && debouncedQuery && (
        <div className="absolute top-full left-0 right-0 mt-2 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl shadow-2xl z-50 overflow-hidden max-h-[500px] overflow-y-auto">
          {isFetching ? (
            <div className="p-6 text-center text-gray-500 dark:text-gray-400 text-sm">
              <div className="inline-block animate-spin w-5 h-5 border-2 border-primary-500 border-t-transparent rounded-full mr-2" />
              Axtarılır...
            </div>
          ) : results.length === 0 ? (
            <div className="p-6 text-center text-gray-500 dark:text-gray-400 text-sm">
              "{debouncedQuery}" üçün nəticə tapılmadı
            </div>
          ) : (
            <>
              <ul>
                {results.map((item) => {
                  const { type, label } = getMediaType(item);
                  const title = item.title || item.name || 'Unknown';
                  const date = item.release_date || item.first_air_date || '';
                  const year = date ? date.split('-')[0] : '';
                  const poster = item.poster_path
                    ? apiConfig.w500Image(item.poster_path)
                    : 'https://via.placeholder.com/100x150?text=No+Image';
                  return (
                    <li key={`${type}-${item.id}`}>
                      <Link
                        to={`/${type}/${item.id}`}
                        onClick={handleItemClick}
                        className="flex items-center gap-3 p-3 hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors"
                      >
                        <img
                          src={poster}
                          alt={title}
                          className="w-12 h-16 object-cover rounded-md bg-gray-100 dark:bg-gray-700 flex-shrink-0"
                          onError={(e) => (e.currentTarget.src = 'https://via.placeholder.com/100x150?text=No+Image')}
                        />
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium text-gray-900 dark:text-gray-100 truncate">{title}</p>
                          <div className="flex items-center gap-2 mt-1">
                            <span className="inline-block px-2 py-0.5 text-xs rounded bg-primary-100 dark:bg-primary-900 text-primary-700 dark:text-primary-300">
                              {label}
                            </span>
                            {year && <span className="text-xs text-gray-500 dark:text-gray-400">{year}</span>}
                            {item.vote_average > 0 && (
                              <span className="text-xs text-yellow-600 dark:text-yellow-400 flex items-center gap-0.5">
                                ⭐ {item.vote_average.toFixed(1)}
                              </span>
                            )}
                          </div>
                        </div>
                      </Link>
                    </li>
                  );
                })}
              </ul>
              <button
                onClick={handleSubmit}
                className="w-full p-3 text-sm font-medium text-center text-primary-600 dark:text-primary-400 border-t border-gray-100 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors"
              >
                Bütün nəticələri göstər →
              </button>
            </>
          )}
        </div>
      )}
    </div>
  );
};

export default SearchDropdown;
