import { githubUrl } from '../data/profile';
import { useRepositories } from '../hooks/useRepositories';
import Button from './Button';
import Icon from './Icon';

export default function Repositories() {
  const { status, repos, retry } = useRepositories();
  return (
    <section className="repo-section" aria-labelledby="repos-title">
      <div className="repo-heading">
        <h2 id="repos-title" className="section-heading">Repositórios recentes</h2>
        <a className="text-action" href={githubUrl}>Perfil no GitHub <Icon name="external" size={17} /></a>
      </div>
      {status === 'loading' && <p role="status">Consultando o GitHub…</p>}
      {status === 'error' && (
        <div>
          <p role="status">Não foi possível carregar os repositórios.</p>
          <Button className="mt-3" onClick={retry}>Tentar de novo</Button>
        </div>
      )}
      {status === 'ready' && (repos.length ? (
        <ul className="repos grid gap-3 sm:grid-cols-2">
          {repos.map(repo => (
            <li className="repo-item border" key={repo.id}>
              <a href={repo.url}><span>{repo.name}</span><Icon name="external" size={17} /></a>
              {repo.language && <p>{repo.language}</p>}
            </li>
          ))}
        </ul>
      ) : <p role="status">O perfil ainda não tem repositórios públicos.</p>)}
    </section>
  );
}
