import { BlogPosts } from 'app/components/posts'
import { siteName } from 'app/site'

export const metadata = {
  title: 'Blog',
  description: `Writing from ${siteName} on products, research, and AI-powered tools.`,
}

export default function Page() {
  return (
    <section className="min-w-0">
      <h1 className="mb-8 text-2xl font-semibold tracking-tighter">My Blog</h1>
      <BlogPosts />
    </section>
  )
}
