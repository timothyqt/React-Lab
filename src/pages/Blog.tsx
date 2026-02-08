import { Link } from 'react-router-dom';
import { POSTS } from '../posts/posts';

function Blog() {
  return (
    <div>
      <h1>Blogs Page</h1>
      <ul>
        {POSTS.map(post => (
          <li key={post.slug}>
            <Link to={`/blog/${post.slug}`}>{post.title} - {post.date}</Link>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default Blog;