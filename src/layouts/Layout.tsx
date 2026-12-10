import { useEffect } from 'react';
import { Outlet, useLocation, useNavigationType } from 'react-router-dom';
import Header from '../components/Header';

export default function Layout() {
  const { pathname, state } = useLocation();
  const keepScroll = state?.keepScroll === true;
  const navigationType = useNavigationType();

  useEffect(() => {
    // On back and forward (POP) the browser restores the position itself.
    if (navigationType !== 'POP' && !keepScroll) window.scrollTo(0, 0);
  }, [pathname, navigationType, keepScroll]);

  return (
    <div className="mx-auto flex min-h-screen max-w-[50rem] flex-col px-5">
      <Header />
      <main className="flex-1 pt-10 pb-20 sm:pt-16">
        <Outlet />
      </main>
      <footer className="flex flex-wrap justify-between gap-x-6 gap-y-1 border-t border-line py-6 text-sm text-muted">
        <span>© {new Date().getFullYear()} Lucas Campos</span>
        <span className="flex gap-5">
          <a className="hover:text-fg" href="https://github.com/lucasdcampos">GitHub</a>
          <a className="hover:text-fg" href="https://linkedin.com/in/lucazof">LinkedIn</a>
          <a className="hover:text-fg" href="mailto:hi@lucasof.com">Email</a>
        </span>
      </footer>
    </div>
  );
}
