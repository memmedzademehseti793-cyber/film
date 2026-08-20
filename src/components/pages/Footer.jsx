const Footer = () => {
  return (
    <footer className="mt-16 border-t border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 transition-colors">
      <div className="container-custom py-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-primary-500 to-indigo-600 flex items-center justify-center">
                <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M18 4v1h-2V4a1 1 0 00-1-1H9a1 1 0 00-1 1v1H6V4a3 3 0 013-3h6a3 3 0 013 3zm-9 0h6v3H9V4zM4 6h16v14H4V6zm2 2v10h12V8H6z" />
                </svg>
              </div>
              <span className="text-lg font-bold bg-gradient-to-r from-primary-600 to-indigo-600 dark:from-primary-400 dark:to-indigo-400 bg-clip-text text-transparent">
                KinoHub
              </span>
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
              TMDB API istifadə edərək qurulmuş film və serial kəşf platforması.
            </p>
          </div>

          <div>
            <h3 className="font-semibold text-gray-900 dark:text-white mb-3">Səhifələr</h3>
            <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
              <li><a href="/" className="hover:text-primary-600 dark:hover:text-primary-400">Ana Səhifə</a></li>
              <li><a href="/movies" className="hover:text-primary-600 dark:hover:text-primary-400">Filmlər</a></li>
              <li><a href="/tvshows" className="hover:text-primary-600 dark:hover:text-primary-400">Seriallar</a></li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-gray-900 dark:text-white mb-3">Haqqında</h3>
            <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
              <li className="flex items-center gap-2">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                Bu məhsul TMDB API-dən istifadə edir, lakin TMDB tərəfindən təsdiq edilməmişdir.
              </li>
            </ul>
            <img
              src="https://www.themoviedb.org/assets/2/v4/logos/v2/blue_short-8e7b30f73a4020692ccca9c88bafe5dcb6f8a6c2f4bc80fbf80b0123f3b604db.svg"
              alt="TMDB"
              className="mt-4 h-4 opacity-70"
            />
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-gray-200 dark:border-gray-800 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-gray-500 dark:text-gray-400">
          <p>© {new Date().getFullYear()} KinoHub. Bütün hüquqlar qorunur.</p>
          <p className="text-center sm:flex-1">
            <span className="inline-flex items-center gap-1.5">
              <svg className="w-3.5 h-3.5 text-primary-500 dark:text-primary-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
              </svg>
              Developed by <span className="font-semibold text-gray-700 dark:text-gray-300">Mehseti Memmedzade</span>
            </span>
          </p>
          <p>React • Redux Toolkit • Tailwind CSS • Swiper</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
