import BlogCard from '../BlogCard'
import SectionHeading from '../SectionHeading'
import { featuredPosts } from '../../data/posts'

function FeaturedPosts() {
  return (
    <section className="flex flex-col w-full bg-white">
      <div className="flex flex-col items-center gap-20 md:gap-24 w-full max-w-[1050px] mx-auto px-6 py-20">
        <SectionHeading
          tagline="Practice Advice"
          title="Featured Posts"
          taglineClassName="text-h6 text-primary"
          titleClassName="text-h2 text-text-dark"
        />

        <div className="flex flex-col lg:flex-row items-stretch gap-[30px] w-full">
          {featuredPosts.map((post) => (
            <BlogCard
              key={post.id}
              variant={post.variant}
              title={post.title}
              description={post.description}
              tags={post.tags}
              date={post.date}
              comments={post.comments}
              isNew={post.isNew}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

export default FeaturedPosts
