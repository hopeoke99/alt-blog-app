import { Suspense, lazy } from 'react';
import { Routes, Route } from 'react-router-dom';
import ErrorBoundary from './components/ErrorBoundary';
import LoadingSpinner from './components/LoadingSpinner';
import Layout from './components/Layout';
import { blogPosts } from './data/blogPosts';
import './App.css';

// Lazy load pages
const HomePage = lazy(() => import('./pages/HomePage'));
const BlogDetailPage = lazy(() => import('./pages/BlogDetailPage'));
const TagPage = lazy(() => import('./pages/TagPage'));
const TagsPage = lazy(() => import('./pages/TagsPage'));
const NotFoundPage = lazy(() => import('./pages/NotFoundPage'));

function App() {
  return (
    <ErrorBoundary>
      <Layout>
        <Suspense fallback={<LoadingSpinner />}>
          <Routes>
            <Route path="/" element={<HomePage posts={blogPosts} />} />
            <Route path="/blog/:id" element={<BlogDetailPage />} />
            <Route path="/tag/:tagName" element={<TagPage />} />
            <Route path="/tags" element={<TagsPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </Suspense>
      </Layout>
    </ErrorBoundary>
  );
}

export default App;
