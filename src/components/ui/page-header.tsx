import type { ReactNode } from "react";
import type { NavLink, SiteImage } from "@/types";
import { Breadcrumbs } from "./breadcrumbs";
import { Photo } from "./photo";

export function PageHeader({ title, lead, crumbs, image, children }: { title: string; lead?: string; crumbs: NavLink[]; image?: SiteImage; children?: ReactNode }) {
  return (
    <header className="wrap pt-5 pb-7 md:pb-9">
      <Breadcrumbs items={crumbs} />
      <div className="mt-4 flex items-end justify-between gap-8 md:mt-5">
        <div><h1 className="t-title">{title}</h1>{lead && <p className="t-lead mt-2.5 max-w-[46rem] text-muted">{lead}</p>}</div>
        {image && <Photo image={image} alt="" sizes="200px" className="hidden aspect-[4/3] w-[12.5rem] shrink-0 md:block" />}
      </div>
      {children}
    </header>
  );
}
