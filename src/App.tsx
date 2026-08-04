import React, { useState, useEffect, useCallback } from 'react';
import { fetchPublications } from './api/publications';
import { Publication } from './types/Publication';
import Slideshow from './components/Slideshow';
import Loader from './components/Loader';

const shuffleArray = <T,>(array: T[]): T[] => {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
};

const App: React.FC = () => {
  const [publications, setPublications] = useState<Publication[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadPublications = useCallback(async () => {
    try {
      setLoading(true);
      const data = await fetchPublications();
      console.log('API Response:', data); // Debug log
      console.log('First publication video:', data.contents[0]?.video); // Debug video field
      // Shuffle publications to mix years
      const shuffledPublications = shuffleArray(data.contents);
      setPublications(shuffledPublications);
    } catch (err) {
      setError('Failed to load publications. Please check your internet connection and disable any ad blockers.');
      console.error('Error loading publications:', err);
      console.warn('If you are using an ad blocker, please disable it for this site or add localhost:3000 to the whitelist.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadPublications();
  }, [loadPublications]);

  if (loading) {
    return <Loader />;
  }

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen text-center p-8 bg-background">
        <h2 className="text-h2-sm md:text-h2 font-bold-eb-garamond text-red-500 mb-4">Connection Error</h2>
        <p className="text-body-sm md:text-body text-gray mb-4">{error}</p>
        <div className="max-w-md text-left bg-lightgray p-6 rounded-lg mb-8">
          <h3 className="font-bold-eb-garamond mb-2">Troubleshooting steps:</h3>
          <ol className="list-decimal list-inside space-y-2 text-body-sm">
            <li>Disable ad blockers (uBlock, AdBlock, etc.)</li>
            <li>Try opening in incognito/private mode</li>
            <li>Check your internet connection</li>
            <li>Try a different browser</li>
          </ol>
        </div>
        <button 
          onClick={loadPublications} 
          className="btn-primary text-h4-sm md:text-h4 px-6 py-3 rounded-lg shadow-lg hover:shadow-xl"
        >
          Try Again
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen relative">
      <Slideshow publications={publications} />
    </div>
  );
};

export default App;
