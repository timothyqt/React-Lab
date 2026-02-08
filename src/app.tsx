import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Footer from './components/Footer/footer.tsx';
import Header from './components/header/header.tsx';
import Home from './pages/Home.tsx';
import Blog from './pages/Blog.tsx';
import FirstCatch from './pages/blog/first-catch/first-catch.tsx';
import BlogPost from './pages/blog/blogPost.tsx';
import NotFound from './pages/NotFound.tsx';

function App() {
  return (
    <Router>
      <div>
        <Header />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/blog/:slug" element={<BlogPost />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
        <Footer />
      </div>
    </Router>
  )
}

export default App