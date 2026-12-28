import type { ReactNode } from "react";
import type { NavLink } from "@/types";
import { Breadcrumbs } from "./breadcrumbs";

export function PageHeader({ title, lead, crumbs, children }: { title: string; lead?: string; crumbs: NavLink[]; children?: ReactNode }) {
  return (
    <header className="wrap pt-6 pb-10 md:pt-8 md:pb-14">
      <Breadcrumbs items={crumbs} />
      <div className="mt-8 grid gap-x-12 gap-y-5 md:mt-12 lg:grid-cols-12 lg:items-end">
        <h1 className="t-title lg:col-span-7">{title}</h1>
        {lead && <p className="t-lead max-w-[38rem] text-muted lg:col-span-5">{lead}</p>}
      </div>
      {children}
    </header>
  );
}
