import { ImageWithFallback } from './figma/ImageWithFallback';

interface FeaturedPostProps {
  title: string;
  excerpt: string;
  image: string;
  author: string;
  date: string;
  readTime: string;
  category: string;
}

export function FeaturedPost({ title, excerpt, image, author, date, readTime, category }: FeaturedPostProps) {
  return (
    <article className="glass glass-hover rounded-xl overflow-hidden mb-12">
      <div className="grid lg:grid-cols-2 gap-0">
        <div className="aspect-video lg:aspect-auto overflow-hidden">
          <ImageWithFallback
            src={image}
            alt={title}
            className="w-full h-full object-cover"
          />
        </div>
        <div className="p-8 flex flex-col justify-center">
          <div className="flex items-center gap-4 mb-4">
            <span className="px-4 py-2 bg-primary text-primary-foreground text-sm rounded-full">
              Featured
            </span>
            <span className="px-3 py-1 bg-primary/10 text-primary text-sm rounded-full">
              {category}
            </span>
            <span className="text-muted-foreground text-sm">{readTime}</span>
          </div>
          <h2 className="text-3xl mb-4 leading-tight">{title}</h2>
          <p className="text-muted-foreground mb-6 leading-relaxed text-lg">{excerpt}</p>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-full flex items-center justify-center">
                <span>{author[0]}</span>
              </div>
              <div>
                <p>{author}</p>
                <p className="text-sm text-muted-foreground">{date}</p>
              </div>
            </div>
            <button className="text-primary hover:underline transition-all">
              Read Full Article →
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}