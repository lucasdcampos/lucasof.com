import { lazy, Suspense, useState } from 'react';
import { GiDinosaurRex } from 'react-icons/gi';
import { Link } from 'react-router-dom';
import { useT } from '../hooks/useLang';
import { usePageTitle } from '../hooks/usePageTitle';

const ChromeDinoGame = lazy(() => import('react-chrome-dino'));

export default function NotFound() {
  const t = useT();
  usePageTitle(t('Page not found', 'Página não encontrada'));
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
          {t('Press space to jump.', 'Aperte espaço para pular.')}
          <button type="button" onClick={() => setIsPlaying(false)} className="link">
            {t('Exit', 'Sair')}
          </button>
        </p>
      </>
    );
  }

  return (
    <>
      <h1 className="text-3xl font-bold">404</h1>
      <p className="mt-2 text-muted">{t('Page went to the void.', 'A página foi para o vazio.')}</p>
      <p className="mt-6">
        <Link to="/" className="link">{t('Back to home', 'Voltar ao início')}</Link>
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
