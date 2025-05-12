import { Faq } from "../components/site/[common]/faq";
import { Testimonials } from "../components/site/[common]/testimonials";
import { Values } from "../components/site/[common]/values";
import Comparison from "../components/site/marketplace/comparison";
import TabList from "../components/site/marketplace/tab-list";
import UseCases from "../components/site/marketplace/use-cases";

export default function Marketplace() {
  return (
    <main className="page-marketplace">
      <TabList />
      <Values />
      <UseCases />
      <Comparison />
      <Testimonials />
      <Faq />
    </main>
  );
}
