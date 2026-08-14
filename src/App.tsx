import { useEffect, useState } from 'react';
import { RouterProvider } from 'react-router-dom';
import AOS from 'aos';
import { Analytics } from '@vercel/analytics/react';
import { router } from './routes';
import SplashScreen from './components/splash/SplashScreen';

function App() {
  const [showSplash, setShowSplash] = useState(true);

  useEffect(() => {
    AOS.init({
      duration: 800,
      easing: 'ease-out-cubic',
      once: true,
      offset: 80,
    });
  }, []);

  return (
    <>
      {showSplash && <SplashScreen onComplete={() => setShowSplash(false)} />}
      {!showSplash && <RouterProvider router={router} />}
      <Analytics />
    </>
  );
}

export default App;
