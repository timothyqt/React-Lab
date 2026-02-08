import { marked } from 'marked';

function MarkdownPost({ content }: { content: string }) {
  const html = marked(content)
  return <div dangerouslySetInnerHTML={{ __html: html }} />
}

export default MarkdownPost;