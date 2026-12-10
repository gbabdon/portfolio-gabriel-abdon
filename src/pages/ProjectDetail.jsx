import { Link, useParams } from 'react-router-dom';
import Icon from '../components/Icon';
import { projects, statuses } from '../data/projects';
import { usePageTitle } from '../hooks/usePageTitle';
import NotFound from './NotFound';

function ProjectContent({ project }) {
  usePageTitle(project.title);

  return (
    <article className="shell page case">
      <Link to="/projetos" className="back"><Icon name="back" size={18} /> Todos os projetos</Link>
      <h1 className="page-title">{project.title}<span>.</span></h1>
      <p className="eyelabel case-meta">{project.kind} <span>·</span> {statuses[project.status]}</p>
      <p className="page-intro">{project.description}</p>
      {project.video && (
        <figure className="case-video">
          <video className="video" controls playsInline preload="none" poster={project.poster}
            aria-label="Demonstração em vídeo de Gota de Tinta">
            <source src={project.video} type="video/mp4" />
            <a href={project.video}>Baixar a demonstração de Gota de Tinta</a>
          </video>
          <figcaption>Registro do jogo em desenvolvimento durante a game jam.</figcaption>
        </figure>
      )}
      <section className="case-notes" aria-labelledby="case-notes">
        <h2 className="section-heading" id="case-notes">{project.video ? 'O que aparece no vídeo' : 'Sobre o projeto'}</h2>
        <p>{project.body}</p>
      </section>
    </article>
  );
}

export default function ProjectDetail() {
  const { slug } = useParams();
  const project = projects.find(item => item.slug === slug);
  return project ? <ProjectContent project={project} /> : <NotFound />;
}
