import type { ComponentType } from 'react'

// Set by entry-server: renderToString cannot wait for React.lazy, so the prerender
// renders the post page directly. The browser leaves it null and loads the lazy chunk.
export const ssrBlogPostPage: { current: ComponentType | null } = { current: null }
