import { lazy, Suspense, useState } from 'react';
import { GiDinosaurRex } from 'react-icons/gi';
import { Link } from 'react-router-dom';
import { usePageTitle } from '../hooks/usePageTitle';

const ChromeDinoGame = lazy(() => import('react-chrome-dino'));

export default function NotFound() {
  usePageTitle('Page not found');
  const [isPlaying, setIsPlaying] = useState(false);

  if (isPlaying) {
    return (
      <>
        {/* The game draws dark sprites, so the dark theme inverts them. */}
        <div className="overflow-hidden in-data-[theme=dark]:invert">
          <Suspense fallback={null}>
            <ChromeDinoGame />
          </Suspense>
        </div>
        <p className="mt-6 flex justify-between text-muted">
          Press space to jump.
          <button type="button" onClick={() => setIsPlaying(false)} className="link">
            Exit
          </button>
        </p>
      </>
    );
  }

  return (
    <>
      <h1 className="text-3xl font-bold">404</h1>
      <p className="mt-2 text-muted">Page went to the void.</p>
      <p className="mt-6">
        <Link to="/" className="link">Back to home</Link>
      </p>
      <button
        type="button"
        onClick={() => setIsPlaying(true)}
        title="???"
        aria-label="???"
        className="mt-24 text-line hover:text-muted"
      >
        <GiDinosaurRex size={24} />
      </button>
    </>
  );
}
