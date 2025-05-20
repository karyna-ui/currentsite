import ArticleBlock from "@/app/components/globals/article-block";
import { Blok } from "@/libs/types/const";
import "./style.scss";

type FeaturedProps = {
  title: string;
  articles: Blok[];
};

export default function Featured({ title, articles }: FeaturedProps) {
  return (
    <section className="blog-featured">
      <h1 className="display layout-grid">{title}</h1>

      <div className="featured layout-grid">
        {articles?.map((item, index) => (
          <ArticleBlock
            key={index}
            blok={item}
            size={index === 0 ? 2 : 1}
            priority
          />
        ))}
      </div>
    </section>
  );
}
