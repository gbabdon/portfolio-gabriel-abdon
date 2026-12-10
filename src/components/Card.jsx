import { Link } from 'react-router-dom';
import { statuses } from '../data/projects';
import Icon from './Icon';

export default function Card({ project }) {
  return (
    <article className="project-card border">
      <Link to={'/projetos/' + project.slug} className="project-card-link grid gap-3"
        aria-label={'Ver projeto ' + project.title}>
        {project.poster ? (
          <div className="card-image">
            <img src={project.poster} alt="Cena do jogo com a gota e árvores desenhadas" width="848" height="474" loading="lazy" />
            <span className="play-badge" aria-hidden="true"><Icon name="play" size={22} /></span>
          </div>
        ) : <div className={'card-icon card-icon-' + project.icon}><Icon name={project.icon} size={55} /></div>}
        <div className="card-copy">
          <p className="eyelabel">{project.kind} <span>·</span> {statuses[project.status]}</p>
          <div className="card-heading"><h2>{project.title}</h2><Icon name="external" /></div>
          <p>{project.description}</p>
        </div>
      </Link>
    </article>
  );
}
