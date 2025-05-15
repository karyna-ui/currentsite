import { Blok } from "@/libs/types/const"
import "./style.scss"
import ArticleBlock from "@/app/components/globals/article-block"

type AllArticlesProps = {
  articles: Blok[]
}

export default function AllArticles({ articles }: AllArticlesProps) {
  return (
    <section className="allArticles">

      <div className="filterBar">
        <span className="label">Filter</span>
        
        
      </div>

      <div className="grid layout-grid">
        {articles?.map((item, index) => (
          <ArticleBlock
            key={index}
            blok={item}
          />
        ))}
      </div>
    </section>
  )
}