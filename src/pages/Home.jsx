import { Link } from 'react-router-dom';
import Button from '../components/Button';
import Icon from '../components/Icon';
import InkPanel from '../components/InkPanel';
import { projects, statuses } from '../data/projects';
import { usePageTitle } from '../hooks/usePageTitle';

export default function Home() {
  usePageTitle();
  const [featured] = projects;

  return (
    <>
      <section className="shell hero" aria-labelledby="name">
        <div className="hero-copy">
          <h1 id="name">Gabriel<br />Abdon<span>.</span></h1>
          <p className="hero-education">Engenharia de Software <span>·</span> 1º período</p>
          <p className="hero-description">Quero criar jogos do primeiro esboço à experiência jogável. Estudo programação, game design e arte.</p>
          <Button to="/projetos" tone="solid">Explorar projetos <Icon name="arrow" /></Button>
        </div>
        <InkPanel />
      </section>

      <section className="feature" aria-labelledby="feature-title">
        <div className="shell feature-inner">
          <h2 id="feature-title" className="section-heading">Em destaque</h2>
          <div className="feature-grid">
            <Link className="feature-image" to="/projetos/gota-de-tinta" aria-label="Abrir o vídeo de Gota de Tinta">
              <img src={featured.poster} alt="Gota de Tinta em um cenário azul de árvores desenhadas" width="848" height="474" loading="lazy" />
              <span className="play-badge" aria-hidden="true"><Icon name="play" size={25} /></span>
            </Link>
            <div className="feature-copy">
              <p className="eyelabel">{featured.kind} <span>·</span> {statuses[featured.status]}</p>
              <h3>{featured.title}</h3>
              <p>{featured.description}</p>
              <Button to="/projetos/gota-de-tinta">Ver vídeo <Icon name="arrow" /></Button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
