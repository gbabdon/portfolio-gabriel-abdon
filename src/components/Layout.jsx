import { useEffect, useRef } from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import { useTheme } from '../contexts/ThemeContext';
import { githubUrl, linkedinUrl } from '../data/profile';
import Button from './Button';
import Icon from './Icon';

function Header() {
  const { theme, toggleTheme } = useTheme();
  const dark = theme === 'escuro';

  return (
    <header className="header">
      <div className="shell header-inner">
        <Link to="/" className="brand" aria-label="Gabriel Abdon, início">GA<span>.</span></Link>
        <nav className="main-nav" aria-label="Principal">
          <NavLink to="/" end>Início</NavLink>
          <NavLink to="/projetos">Projetos</NavLink>
          <NavLink to="/sobre">Sobre mim</NavLink>
        </nav>
        <Button className="theme-toggle" onClick={toggleTheme}
          aria-label={dark ? 'Ativar tema claro' : 'Ativar tema escuro'}>
          <Icon name={dark ? 'sun' : 'moon'} size={19} />
          <span>{dark ? 'Claro' : 'Escuro'}</span>
        </Button>
      </div>
    </header>
  );
}

export default function Layout() {
  const { pathname } = useLocation();
  const main = useRef(null);
  const previousPath = useRef(pathname);

  useEffect(() => {
    if (previousPath.current === pathname) return;
    previousPath.current = pathname;
    window.scrollTo(0, 0);
    main.current?.focus({ preventScroll: true });
  }, [pathname]);

  return (
    <>
      <a href="#conteudo" className="skip-link">Pular para o conteúdo</a>
      <Header />
      <main id="conteudo" ref={main} tabIndex={-1}><Outlet /></main>
      <footer className="shell footer">
        <div><strong>Gabriel Abdon</strong><p>Engenharia de Software · 1º período</p></div>
        <nav aria-label="Redes sociais">
          <a href={githubUrl}>GitHub <Icon name="external" size={15} /></a>
          <a href={linkedinUrl}>LinkedIn <Icon name="external" size={15} /></a>
        </nav>
      </footer>
    </>
  );
}
