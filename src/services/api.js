import { githubUser, githubUrl } from '../data/profile';

export async function fetchPublicRepositories(signal) {
  const url = 'https://api.github.com/users/' + githubUser + '/repos?type=owner&sort=updated&per_page=4';
  const response = await fetch(url, { signal });
  if (!response.ok) throw new Error('GitHub retornou HTTP ' + response.status);

  const data = await response.json();
  if (!Array.isArray(data)) throw new Error('Formato inesperado na resposta do GitHub');

  return data.filter(item => Number.isInteger(item?.id) && typeof item.name === 'string' && item.name)
    .map(item => ({
      id: item.id,
      name: item.name,
      language: typeof item.language === 'string' ? item.language : null,
      url: githubUrl + '/' + encodeURIComponent(item.name),
    }));
}
