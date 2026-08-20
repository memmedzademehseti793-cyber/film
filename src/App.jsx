import Header from './components/pages/Header';
import Footer from './components/pages/Footer';
import MyRoutes from './layout/MyRoutes';

function App() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <div className="flex-1">
        <MyRoutes />
      </div>
      <Footer />
    </div>
  );
}

export default App;
