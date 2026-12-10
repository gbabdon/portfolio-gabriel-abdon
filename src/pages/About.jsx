import Icon from '../components/Icon';
import Repositories from '../components/Repositories';
import { githubUrl, linkedinUrl, tools } from '../data/profile';
import { usePageTitle } from '../hooks/usePageTitle';

export default function About() {
  usePageTitle('Sobre mim');
  return (
    <section className="shell page about" aria-labelledby="about-heading">
      <h1 className="page-title" id="about-heading">Sobre mim<span>.</span></h1>
      <div className="profile-grid">
        <figure className="portrait">
          <img src="/midia/gabriel-abdon.jpg" width="406" height="500" alt="Retrato de Gabriel Abdon" />
        </figure>
        <div className="bio">
          <p className="eyelabel">Engenharia de Software <span>·</span> 1º período</p>
          <p>Sou Gabriel Abdon e a área que mais me motiva é o desenvolvimento de jogos. Gosto de entender todas as etapas, da ideia e das mecânicas à programação, aos cenários e aos personagens.</p>
          <p>Quero me especializar em games e aprender a contribuir em diferentes etapas de um projeto, incluindo game design, direção de arte e desenvolvimento artístico.</p>
          <div className="contacts flex flex-wrap gap-3">
            <a href={githubUrl}>GitHub <Icon name="external" size={17} /></a>
            <a href={linkedinUrl}>LinkedIn <Icon name="external" size={17} /></a>
          </div>
        </div>
      </div>
      <section className="tool-section" aria-labelledby="tech-heading">
        <h2 id="tech-heading" className="section-heading">Tecnologias e ferramentas</h2>
        <ul className="tools grid gap-px sm:grid-cols-2 lg:grid-cols-4">
          {tools.map(tool => <li key={tool.label}><span>{tool.area}</span><strong>{tool.label}</strong></li>)}
        </ul>
      </section>
      <Repositories />
    </section>
  );
}
