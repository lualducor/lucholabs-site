import { renderToString } from 'react-dom/server'
import { StaticRouter } from 'react-router'
import App from './App'
import { BlogPostPage } from './pages/BlogPostPage'
import { ssrBlogPostPage } from './lib/blog/ssrPage'

export { profilePageSchema } from './lib/jsonld'

ssrBlogPostPage.current = BlogPostPage

export function render(url: string) {
  return renderToString(
    <StaticRouter location={url}>
      <App />
    </StaticRouter>,
  )
}
