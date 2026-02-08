const postModules = import.meta.glob<{ default: string }>('./*.md', { query: '?raw', import: 'default' });

interface Post {
  slug: string;
  title: string;
  date: string;
  module: () => Promise<string>;
}

export const POSTS: Post[] = Object.entries(postModules).map(([path, module]) => {
  const filename = path.split('/').pop()?.replace('.md', '') || '';
  
  const title = filename
    .split('-')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');

  const date = new Date().toISOString().split('T')[0];

  return {
    slug: filename,
    title,
    date,
    module
  };
});
