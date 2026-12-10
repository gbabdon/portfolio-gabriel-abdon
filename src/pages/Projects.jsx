import { useSearchParams } from 'react-router-dom';
import Button from '../components/Button';
import Card from '../components/Card';
import { projects, statuses } from '../data/projects';
import { usePageTitle } from '../hooks/usePageTitle';

const filters = [{ value: '', label: 'Todos' }, ...Object.entries(statuses).map(([value,label]) => ({ value, label }))];

export default function Projects() {
  usePageTitle('Projetos');
  const [params, setParams] = useSearchParams();
  const active = filters.find(filter => filter.value === params.get('fase'))?.value ?? '';
  const visible = projects.filter(project => !active || project.status === active);

  return (
    <section className="shell page" aria-labelledby="project-list-heading">
      <h1 id="project-list-heading" className="page-title">Projetos<span>.</span></h1>
      <p className="page-intro">Jogos em elaboração e um projeto de pesquisa em fase inicial.</p>
      <div className="filters flex flex-wrap gap-2" role="group" aria-label="Filtrar por fase">
        {filters.map(({ value, label }) => (
          <Button key={value} aria-pressed={active === value}
            onClick={() => setParams(value ? { fase: value } : {})}>
            {label}
          </Button>
        ))}
      </div>
      <p className="sr-only" role="status">{visible.length} {visible.length === 1 ? 'projeto' : 'projetos'}</p>
      <div className="project-list grid gap-4">
        {visible.map(project => <Card project={project} key={project.slug} />)}
      </div>
    </section>
  );
}
