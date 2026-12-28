import { ProjectGallery } from "@/components/gallery/project-gallery";
import { ContactCta } from "@/components/ui/contact-cta";
import { PageHeader } from "@/components/ui/page-header";
import { projects } from "@/data/projects";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("Realizacje", "Zdjęcia wnętrz i elewacji ze sztukaterią oraz deską elewacyjną Styroplast.", "/realizacje", "/images/original/willa-front.webp");
const LAYOUT = [{ cell: "md:col-span-7", ratio: "aspect-[3/2]" }, { cell: "md:col-span-5", ratio: "aspect-[4/5]" }, { cell: "md:col-span-5", ratio: "aspect-[4/3]" }, { cell: "md:col-span-7", ratio: "aspect-[3/2]" }, { cell: "md:col-span-6", ratio: "aspect-[3/2]" }, { cell: "md:col-span-6", ratio: "aspect-[3/2]" }];

export default function ProjectsPage() {
  return (
    <>
      <PageHeader title="Realizacje" lead="Prawdziwe zdjęcia domów, kamienic i obiektów z naszymi elementami. Bez wizualizacji." crumbs={[{ label: "Realizacje", href: "/realizacje" }]} />
      <div className="wrap pb-[var(--space-section)]"><ProjectGallery projects={projects} layout={LAYOUT} filter /></div>
      <ContactCta />
    </>
  );
}
