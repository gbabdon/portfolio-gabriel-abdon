import Button from '../components/Button';
import Icon from '../components/Icon';
import { usePageTitle } from '../hooks/usePageTitle';

export default function NotFound() {
  usePageTitle('Página não encontrada');
  return (
    <section className="shell page">
      <h1 className="page-title">Página não encontrada<span>.</span></h1>
      <Button className="mt-6" to="/" tone="solid"><Icon name="back" /> Voltar ao início</Button>
    </section>
  );
}
