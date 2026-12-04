import { Terminal } from "@/components/terminal/Terminal";
import { DocumentView } from "@/components/ui/DocumentView";
import { Hero } from "@/components/ui/Hero";

export default function Home() {
  return (
    <main className="desk-scene relative overflow-hidden">
      <Hero />
      <DocumentView />
      <Terminal />
    </main>
  );
}
