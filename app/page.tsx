import { DocumentView } from "@/components/ui/DocumentView";
import { Hero } from "@/components/ui/Hero";

export default function Home() {
  return (
    <main id="main-content" tabIndex={-1} className="desk-scene relative overflow-hidden">
      <Hero />
      <DocumentView />
    </main>
  );
}
