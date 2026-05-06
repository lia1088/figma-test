type Props = {
  readTime: string
  date: string
  tag: string
  title: string
  ctaText: string
  ctaHref: string
  image: string
  avatar: string
}

export default function ArticleCard({ readTime, date, tag, title, ctaText, ctaHref, image, avatar }: Props) {
  return (
    <div className="flex flex-col gap-6 p-6 flex-1 min-w-0">

      {/* Meta row */}
      <div className="flex items-center gap-2">
        <span className="font-[family-name:var(--font-dm-mono)] text-[12px] text-[#707070] tracking-[0.12px] uppercase">
          {readTime}
        </span>
        <span className="w-1 h-1 rounded-full bg-[#707070]" />
        <span className="font-[family-name:var(--font-dm-mono)] text-[12px] text-[#707070] tracking-[0.12px] uppercase">
          {date}
        </span>
        <span className="font-[family-name:var(--font-dm-mono)] font-medium text-[14px] text-[#d43a65] tracking-[0.14px] uppercase">
          {tag}
        </span>
      </div>

      {/* Title */}
      <h3 className="font-[family-name:var(--font-inter)] font-semibold text-[20px] text-[#1e1e1e] leading-[1.2]">
        {title}
      </h3>

      {/* Avatar */}
      <div className="w-10 h-10 rounded-full border border-[rgba(30,30,30,0.1)] overflow-hidden shrink-0">
        <img src={avatar} alt="Author" className="w-full h-full object-cover" />
      </div>

      {/* CTA */}
      <a
        href={ctaHref}
        className="font-[family-name:var(--font-dm-mono)] font-medium text-[16px] text-[#d43a65] underline"
      >
        {ctaText}
      </a>

      {/* Cover image */}
      <div className="aspect-video w-full overflow-hidden">
        <img src={image} alt={title} className="w-full h-full object-cover" />
      </div>

    </div>
  )
}
