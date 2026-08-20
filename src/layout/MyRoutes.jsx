import { Route, Routes } from 'react-router-dom';
import Home from '../components/pages/Home';
import Catalog from '../components/pages/Catalog';
import TvShow from '../components/pages/TvShow';
import MovieDetail from '../components/pages/MovieDetail';
import TvDetail from '../components/pages/TvDetail';
import SearchResults from '../components/pages/SearchResults';

const NotFound = () => (
  <div className="container-custom py-20 text-center">
    <h1 className="text-6xl font-extrabold text-primary-600 dark:text-primary-400 mb-4">404</h1>
    <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">Səhifə tapılmadı</h2>
    <p className="text-gray-600 dark:text-gray-300">Axtardığınız səhifə mövcud deyil.</p>
  </div>
);

const MyRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/movies" element={<Catalog />} />
      <Route path="/tvshows" element={<TvShow />} />
      <Route path="/catalog" element={<Catalog />} />
      <Route path="/tvshow" element={<TvShow />} />
      <Route path="/movie/:id" element={<MovieDetail />} />
      <Route path="/tv/:id" element={<TvDetail />} />
      <Route path="/search" element={<SearchResults />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
};

export default MyRoutes;
