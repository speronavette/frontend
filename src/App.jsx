import React, { lazy, Suspense, useEffect, memo } from 'react';
import { Routes, Route, Link, useLocation } from 'react-router-dom';
import { Toaster } from "./components/ui/toaster";
import { HelmetProvider } from 'react-helmet-async';
import { EN_LIVE } from './data/enTransfers';
import CookieBanner, { CookieLink } from './components/CookieBanner';
import ForeignFooter from './components/en/ForeignFooter';
import { NEED_KEYS, needPath } from './data/needSlugs';
import { samePage } from './data/langLinks';
import { CITY_PAGES } from './data/cityPages';

// Imports directs pour les pages critiques (pas de lazy loading)
import Home from './pages/Home';

// Lazy loading optimisé pour les pages non critiques
const Services = lazy(() => 
  import('./pages/Services').then(module => ({ 
    default: module.default 
  }))
);
const Contact = lazy(() => import('./pages/Contact'));
const CalculationResult = lazy(() => import('./components/CalculationResult'));
const BookingForm = lazy(() => import('./components/BookingForm'));
const Confirmation = lazy(() => import('./pages/Confirmation'));
const TermsAndConditions = lazy(() => import('./pages/TermsAndConditions'));
const FAQ = lazy(() => import('./pages/FAQ'));
const Avis = lazy(() => import('./pages/Avis'));
const EnHome = lazy(() => import('./pages/en/EnHome'));
const CityPage = lazy(() => import('./pages/CityPage'));
const EnDestination = lazy(() => import('./pages/en/EnDestination'));
const EnBookingConfirmed = lazy(() => import('./pages/en/EnBookingConfirmed'));
const NeedPage = lazy(() => import('./pages/en/NeedPage'));
const QuoteBooking = lazy(() => import('./pages/quote/QuoteBooking'));
const QuoteAdmin = lazy(() => import('./pages/quote/QuoteAdmin'));
const ItHome = lazy(() => import('./pages/it/ItHome'));
const ItDestination = lazy(() => import('./pages/it/ItDestination'));
const EsHome = lazy(() => import('./pages/es/EsHome'));
const EsDestination = lazy(() => import('./pages/es/EsDestination'));
const PtHome = lazy(() => import('./pages/pt/PtHome'));
const PtDestination = lazy(() => import('./pages/pt/PtDestination'));


// Pages spécialisées avec preload
const BrusselsAirport = lazy(() => 
  import('./pages/BrusselsAirport').then(module => {
    // Preload des ressources liées si nécessaire
    return { default: module.default };
  })
);
const CharleroiAirport = lazy(() => import('./pages/CharleroiAirport'));
const ParisCDGAirport = lazy(() => import('./pages/ParisCDGAirport'));

// Pages de blog (faible priorité)
const Blog = lazy(() => import('./pages/Blog'));
const BlogPost = lazy(() => import('./pages/BlogPost'));

// Styles (chargement conditionnel)


// Optimisation: Fonction updatePageTitle memoized
const updatePageTitle = (() => {
  let lastTitle = '';
  return (title) => {
    if (title !== lastTitle) {
      document.title = title;
      lastTitle = title;
    }
  };
})();

// Exposer globalement seulement si nécessaire
if (typeof window !== 'undefined') {
  window.updatePageTitle = updatePageTitle;
}

// Composant de chargement optimisé
const LoadingSpinner = memo(() => (
  <div className="flex justify-center items-center min-h-[200px]" role="status" aria-label="Chargement">
    <div 
      className="w-8 h-8 border-2 border-spero border-t-transparent rounded-full animate-spin"
      aria-hidden="true"
    ></div>
    <span className="sr-only">Chargement...</span>
  </div>
));

// Composant Google Analytics optimisé avec memo
const GoogleAnalytics = memo(() => {
  const location = useLocation();

  useEffect(() => {
    // Optimisation: Vérification en une fois
    if (typeof window !== 'undefined' && window.gtag) {
      try {
        window.gtag('config', 'G-F5B5DN321P', {
          page_path: location.pathname + location.search,
          custom_map: { custom_parameter: 'performance_optimized' }
        });
      } catch (error) {
        // Silent fail pour éviter les logs en production
        if (process.env.NODE_ENV === 'development') {
          console.warn('Google Analytics error:', error);
        }
      }
    }
  }, [location.pathname, location.search]); // Plus spécifique

  return null;
});

// Sélecteur de langue commun (FR | EN | IT | ES | PT)
const LANGS = [['fr', '/', 'FR'], ['en', '/en', 'EN'], ['it', '/it', 'IT'], ['es', '/es', 'ES'], ['pt', '/pt', 'PT']];
const LangSwitch = ({ current, label, pathname = '' }) => (
  <div className="text-sm font-semibold" aria-label={label}>
    {LANGS.map(([code, to, txt], i) => (
      <React.Fragment key={code}>
        {i > 0 && <span className="mx-2" aria-hidden="true">|</span>}
        {code === current
          ? <span aria-current="true">{txt}</span>
          : <Link to={samePage(pathname, code) || to} hrefLang={code} lang={code} className="opacity-80 hover:opacity-100">{txt}</Link>}
      </React.Fragment>
    ))}
  </div>
);

const FOREIGN_NAV = {
  en: { aria: 'Main navigation', lang: 'Language', home: ['/en', 'Airport transfers'], links: [['/en/charleroi-airport-to-brussels', 'Brussels'], ['/en/charleroi-airport-to-bruges', 'Bruges'], ['/en/charleroi-airport-to-ghent', 'Ghent'], ['/en/charleroi-airport-to-antwerp', 'Antwerp'], ['/en/charleroi-airport-to-namur', 'Namur']] },
  it: { aria: 'Navigazione principale', lang: 'Lingua', home: ['/it', 'Transfer aeroporto'], links: [['/it/aeroporto-charleroi-bruxelles', 'Bruxelles'], ['/it/aeroporto-charleroi-bruges', 'Bruges'], ['/it/aeroporto-charleroi-gand', 'Gand'], ['/it/aeroporto-charleroi-anversa', 'Anversa'], ['/it/aeroporto-charleroi-namur', 'Namur']] },
  es: { aria: 'Navegación principal', lang: 'Idioma', home: ['/es', 'Traslado aeropuerto'], links: [['/es/aeropuerto-charleroi-bruselas', 'Bruselas'], ['/es/aeropuerto-charleroi-brujas', 'Brujas'], ['/es/aeropuerto-charleroi-gante', 'Gante'], ['/es/aeropuerto-charleroi-amberes', 'Amberes'], ['/es/aeropuerto-charleroi-namur', 'Namur']] },
  pt: { aria: 'Navegação principal', lang: 'Idioma', home: ['/pt', 'Transfer aeroporto'], links: [['/pt/aeroporto-charleroi-bruxelas', 'Bruxelas'], ['/pt/aeroporto-charleroi-bruges', 'Bruges'], ['/pt/aeroporto-charleroi-gante', 'Gante']] }
};

// Navigation memoized pour éviter les re-renders
const Navigation = memo(() => {
  const { pathname } = useLocation();
  const foreign = ['en', 'it', 'es', 'pt'].find((l) => pathname === `/${l}` || pathname.startsWith(`/${l}/`));
  if (foreign) {
    const n = FOREIGN_NAV[foreign];
    return (
      <nav className="bg-spero text-white p-4" aria-label={n.aria}>
        <div className="max-w-6xl mx-auto flex flex-wrap gap-y-2 justify-between items-center px-4">
          <div className="flex flex-wrap gap-x-4 gap-y-1">
            {[n.home, ...n.links].map(([to, txt]) => <Link key={to} to={to} className="hover:text-opacity-80">{txt}</Link>)}
          </div>
          <LangSwitch current={foreign} label={n.lang} pathname={pathname} />
        </div>
      </nav>
    );
  }
  return (
    <nav className="bg-spero text-white p-4" aria-label="Navigation principale">
      <div className="max-w-6xl mx-auto flex flex-wrap gap-y-2 justify-between items-center px-4">
        <div className="flex flex-wrap gap-x-4 gap-y-1">
          <Link to="/" className="hover:text-opacity-80" aria-label="Accueil">Accueil</Link>
          <Link to="/services" className="hover:text-opacity-80">Services</Link>
          <Link to="/blog" className="hover:text-opacity-80">Blog</Link>
          <Link to="/avis" className="hover:text-opacity-80">Avis clients</Link>
          <Link to="/contact" className="hover:text-opacity-80">Contactez-nous</Link>
          <Link to="/faq" className="hover:text-opacity-80">FAQ</Link>
        </div>
        {EN_LIVE && <LangSwitch current="fr" label="Langue" />}
      </div>
    </nav>
  );
});

// Footer memoized
const Footer = memo(() => (
  <footer className="bg-spero text-white py-8" id="contact">
    <div className="max-w-6xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-8">
      <div>
        <h3 className="font-bold">Spero Navette</h3>
        <p>Les vacances à votre porte !</p>
        <p className="mt-2">Service de navette entre votre domicile et les aéroports de Bruxelles, Charleroi et autres destinations</p>
      </div>
      <div>
        <h3 className="font-bold mb-2">Information</h3>
        <Link to="/conditions-generales" className="block hover:text-opacity-80">Conditions générales</Link>
        <CookieLink className="block text-left hover:text-opacity-80" />
        <Link to="/avis" className="block hover:text-opacity-80">Avis clients</Link>
        <Link to="/blog" className="block hover:text-opacity-80">Blog</Link>
        <Link to="/faq" className="block hover:text-opacity-80">FAQ</Link>
        <div className="mt-4">
          <h4 className="font-medium mb-1">Navette aéroport depuis</h4>
          <ul className="text-sm mb-3 columns-2 gap-4">
            {CITY_PAGES.map((c) => (
              <li key={c.slug}><Link to={`/navette-aeroport-depuis-${c.slug}`} className="hover:underline">{c.name}</Link></li>
            ))}
          </ul>
          <h4 className="font-medium mb-1">Aéroports desservis</h4>
          <ul className="text-sm">
            <li>Aéroport de Bruxelles-Zaventem</li>
            <li>Aéroport de Charleroi</li>
            <li>Aéroport de Paris CDG</li>
            <li>Aéroport d&apos;Amsterdam Schiphol</li>
          </ul>
        </div>
      </div>
      <div>
        <h3 className="font-bold">Nous contacter</h3>
        <p>Téléphone : <a href="tel:+32490197914" className="hover:underline">0490 19 79 14</a></p>
        <p>WhatsApp : <a href="https://wa.me/32490197914" target="_blank" rel="noopener noreferrer" className="hover:underline">0490 19 79 14</a></p>
        <p>Email : <a href="mailto:info@spero-navette.be" className="hover:underline">info@spero-navette.be</a></p>
        <p className="mt-2">
          <span className="block">Téléphone :</span>
          <span className="block text-sm">Lundi au vendredi : 10h - 19h</span>
          <span className="block text-sm">Samedi : 10h - 16h</span>
        </p>
        <p className="mt-2 text-sm">Réservation en ligne 24h/24 · Navettes 24h/24, 7j/7</p>
      </div>
    </div>
    <div className="max-w-6xl mx-auto px-4 mt-8 pt-4 border-t border-white/30 text-sm text-center">
      <p>Spero Navette SRL · BE 1007.320.551 · Rue du Centenaire 87, 6032 Mont-sur-Marchienne (Charleroi)</p>
      <p className="mt-1">Transporteur agréé et assuré</p>
      <p className="mt-2">© {new Date().getFullYear()} Spero Navette SRL. Tous droits réservés. | Navette aéroport Bruxelles, Charleroi et toutes destinations</p>
    </div>
  </footer>
));

// Pied de page dans la langue de la page
const SiteFooter = () => {
  const { pathname } = useLocation();
  const lang = ['en', 'it', 'es', 'pt'].find((l) => pathname === `/${l}` || pathname.startsWith(`/${l}/`));
  return lang ? <ForeignFooter lang={lang} /> : <Footer />;
};

// Preload des routes critiques
const preloadCriticalRoutes = () => {
  const criticalRoutes = [
    () => import('./components/CalculationResult'),
    () => import('./components/BookingForm')
  ];
  
  // Preload avec un délai pour ne pas bloquer le chargement initial
  setTimeout(() => {
    criticalRoutes.forEach(route => {
      route().catch(() => {}); // Échec silencieux
    });
  }, 2000);
};

// Hook d'optimisation du chargement
const useLoadingOptimization = () => {
  useEffect(() => {
    // Preload des routes critiques après le chargement initial
    preloadCriticalRoutes();
    
    // Optimisation: lazy load des images
    const images = document.querySelectorAll('img[data-src]');
    const imageObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const img = entry.target;
          img.src = img.dataset.src;
          img.classList.remove('lazy-load');
          img.classList.add('loaded');
          imageObserver.unobserve(img);
        }
      });
    });
    
    images.forEach(img => imageObserver.observe(img));
    
    return () => {
      images.forEach(img => imageObserver.unobserve(img));
    };
  }, []);
};

// Composant principal App optimisé
function App() {
  useLoadingOptimization();

  return (
    <HelmetProvider>
      <div className="flex flex-col min-h-screen bg-white text-[#1d1d1b]">
        <GoogleAnalytics />
        <Navigation />

        <main className="flex-grow px-4 sm:px-6 lg:px-8">
          <Suspense fallback={<LoadingSpinner />}>
            <Routes>
              {/* Route critique sans lazy loading */}
              <Route path="/" element={<Home />} />
              
              {/* Routes importantes avec lazy loading */}
              <Route path="/result" element={<CalculationResult />} />
              <Route path="/reservation" element={<BookingForm />} />
              
              {/* Routes secondaires */}
              <Route path="/services" element={<Services />} />
              <Route path="/avis" element={<Avis />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/confirmation" element={<Confirmation />} />
              <Route path="/conditions-generales" element={<TermsAndConditions />} />
              <Route path="/faq" element={<FAQ />} />
              
              {/* Routes spécialisées aéroports */}
              <Route path="/navette-aeroport-bruxelles-zaventem" element={<BrusselsAirport />} />
              <Route path="/navette-aeroport-charleroi" element={<CharleroiAirport />} />
              <Route path="/navette-aeroport-paris-cdg" element={<ParisCDGAirport />} />
              
              {/* Routes blog (faible priorité) */}
              <Route path="/blog" element={<Blog />} />
              <Route path="/blog/:postId" element={<BlogPost />} />

              {/* Pages « Navette aéroport depuis <commune> » */}
              {CITY_PAGES.map((c) => (
                <Route key={c.slug} path={`/navette-aeroport-depuis-${c.slug}`} element={<CityPage slug={c.slug} />} />
              ))}

              {/* Pages anglaises : transferts depuis l'aéroport de Charleroi */}
              <Route path="/en" element={<EnHome />} />
              {['en', 'it', 'es'].flatMap((l) => NEED_KEYS.map((k) => (
                <Route key={l + k} path={needPath(l, k)} element={<NeedPage key={l + k} lang={l} need={k} />} />
              )))}
              <Route path="/en/:route" element={<EnDestination />} />
              <Route path="/en/booking-confirmed" element={<EnBookingConfirmed />} />

              {/* Pages italiennes */}
              <Route path="/it" element={<ItHome />} />
              <Route path="/it/:route" element={<ItDestination />} />
              <Route path="/it/prenotazione-confermata" element={<EnBookingConfirmed lang="it" />} />

              {/* Pages espagnoles */}
              <Route path="/es" element={<EsHome />} />
              <Route path="/es/:route" element={<EsDestination />} />
              <Route path="/es/reserva-confirmada" element={<EnBookingConfirmed lang="es" />} />

              {/* Pages portugaises */}
              <Route path="/pt" element={<PtHome />} />
              <Route path="/pt/:route" element={<PtDestination />} />
              <Route path="/pt/reserva-confirmada" element={<EnBookingConfirmed lang="pt" />} />

              {/* Liens de devis (prix convenu sur WhatsApp) + page privée pour les créer */}
              <Route path="/en/quote/:token" element={<QuoteBooking lang="en" />} />
              <Route path="/it/preventivo/:token" element={<QuoteBooking lang="it" />} />
              <Route path="/es/presupuesto/:token" element={<QuoteBooking lang="es" />} />
              <Route path="/pt/orcamento/:token" element={<QuoteBooking lang="pt" />} />
              <Route path="/reservation-devis/:token" element={<QuoteBooking lang="fr" />} />
              <Route path="/reservation-confirmee" element={<EnBookingConfirmed lang="fr" />} />
              <Route path="/devis" element={<QuoteAdmin />} />
            </Routes>
          </Suspense>
        </main>

        <SiteFooter />
        <CookieBanner />
        <Toaster />
      </div>
    </HelmetProvider>
  );
}

export default memo(App);
