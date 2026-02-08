import MarkdownPost from '../../components/markdownPost';
import { useParams } from 'react-router-dom';

// import firstCatchContent from '../../posts/first-catch.md?raw';
// import secondCatchContent from '../../posts/second-catch.md?raw';

// const postMap: Record<string, string> = {
//   'first-catch': firstCatchContent,
//   'second-catch': secondCatchContent,
// };

const mdFiles = import.meta.glob<string>('../../posts/*.md', {eager: true, query: '?raw', import: 'default' });
let postMap: Record<string, string> = {};

for (const [path, importPost] of Object.entries(mdFiles)) {
  const filename = path.split('/').pop()?.replace('.md', '') || '';
  postMap[filename] = importPost; 
}

function BlogPost() {
  let { slug } = useParams();
  if (!slug) {
    return <div>Post not found</div>;
  }
  const content = postMap[slug];
  if (!content) {
    return <div>Post not found</div>;
  }

  return (
    <div>
      <MarkdownPost content={content} />
    </div>
  );
}

export default BlogPost;