import { byCode, summarise } from "@/data";
import { ProfileSwitcher } from "./profile-switcher";

const USES = [
  { series: "LW", title: "Na styku ściany i sufitu", text: "Klasyczna listwa przysufitowa, która maskuje łączenie i pęknięcia." },
  { series: "LG", title: "Światło na sufit", text: "Za listwą chowa się taśma LED skierowana w górę." },
  { series: "LD", title: "Światło na ścianę", text: "Taśma LED świeci w dół i podkreśla fakturę ściany." },
  { series: "LK", title: "Przed szyną karnisza", text: "Listwa zasłania szynę i haczyki, zasłona opada spod sufitu." },
];

export function HomeProfiles() {
  const patterns = ["7", "3", "21", "23", "28"].map((number) => ({ number, uses: USES.map((u) => ({ ...u, product: summarise(byCode(u.series + number)) })) }));
  return (
    <section className="on-dark bg-grafit text-white" aria-labelledby="profile">
      <div className="section wrap">
        <div className="mb-10 grid gap-x-12 gap-y-4 md:mb-14 lg:grid-cols-12 lg:items-end"><h2 id="profile" className="t-title lg:col-span-7">Jeden wzór, cztery zastosowania</h2><p className="t-lead text-white/80 lg:col-span-5">Listwy XPS o tym samym numerze mają ten sam rysunek widocznej krawędzi. Dzięki temu listwa przysufitowa, oświetlenie i osłona karnisza w jednym pokoju do siebie pasują.</p></div>
        <ProfileSwitcher patterns={patterns} />
      </div>
    </section>
  );
}
