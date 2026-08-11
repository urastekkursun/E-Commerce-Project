import { Calendar, MessageCircle, ChevronRight } from 'lucide-react'

// Mobilde dikey, md üstünde yatay yerleşim.
function BlogCard({ image, title, description, tags, date, comments, isNew }) {
  return (
    <article className="flex flex-col lg:flex-row items-stretch w-full lg:flex-1 lg:min-w-0 bg-white shadow-[0px_2px_4px_rgba(0,0,0,0.1)]">
      <div className="relative flex w-full lg:w-[209px] lg:flex-shrink-0 h-[300px] lg:h-auto">
        <img src={image} alt={title} className="w-full h-full object-cover" />
        {isNew && (
          <span className="absolute left-5 top-5 flex flex-row items-center px-2.5 bg-danger rounded-[3px] text-h6 text-white shadow-[0px_2px_4px_rgba(0,0,0,0.1)]">
            NEW
          </span>
        )}
      </div>

      <div className="flex flex-col items-start gap-2.5 min-w-0 flex-1 px-[25px] pt-[25px] pb-[35px]">
        <div className="flex flex-row flex-wrap items-center gap-[15px]">
          {tags.map((tag, index) => (
            <span
              key={tag}
              className={`text-small ${index === 0 ? 'text-disabled' : 'text-text-second'}`}
            >
              {tag}
            </span>
          ))}
        </div>

        <h3 className="text-h4 text-text-dark">{title}</h3>
        <p className="text-paragraph text-text-second">{description}</p>

        <div className="flex flex-row flex-wrap justify-between items-center gap-2.5 w-full py-[15px]">
          <div className="flex flex-row items-center gap-1.5">
            <Calendar size={16} className="text-primary" />
            <span className="text-small text-text-second">{date}</span>
          </div>
          <div className="flex flex-row items-center gap-1.5">
            <MessageCircle size={16} className="text-success" />
            <span className="text-small text-text-second">{comments}</span>
          </div>
        </div>

        <a href="#" className="flex flex-row items-center gap-2.5">
          <span className="text-h6 text-text-second">Learn More</span>
          <ChevronRight size={16} className="text-primary" />
        </a>
      </div>
    </article>
  )
}

export default BlogCard
