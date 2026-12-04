import { Cover } from "@/components/ui/Cover";
import { DocumentView } from "@/components/ui/DocumentView";

export default function Home() {
  return (
    <main className="desk-scene relative overflow-hidden">
      <Cover />
      <DocumentView />
    </main>
  );
}
