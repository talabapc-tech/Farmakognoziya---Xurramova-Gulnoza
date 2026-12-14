import TopicList from "@/components/TopicList";
import { TOTAL_TOPICS } from "@/lib/data";

export default function Page() {
  return (
    <section className="page" aria-label="Mavzular">
      <div>
        <h1 className="title">Mavzular</h1>
        <p className="sub">{TOTAL_TOPICS} mavzu. Bosing, ochiladi.</p>
      </div>
      <TopicList />
    </section>
  );
}
