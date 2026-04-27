import { BlogPosts } from 'app/components/posts'
import { siteName } from 'app/site'

export const metadata = {
  title: 'Blog',
  description: `Writing from ${siteName} on products, research, and AI-powered tools.`,
}

export default function Page() {
  return (
    <section>
      <h1 className="font-semibold text-2xl mb-8 tracking-tighter">My Blog</h1>
      <BlogPosts />
    </section>
  )
}
