"use client";
import { useSearchParams } from "next/navigation";
import { useRef, useState, type FormEvent } from "react";

const TOPICS = { dom: "Produkt do domu", przemysl: "Zamówienie dla firmy lub przemysłu", wspolpraca: "Współpraca handlowa" };
type Errors = Partial<Record<"imie" | "email" | "wiadomosc" | "zgoda", string>>;

/** Demo form: validates and confirms locally, never sends anything. */
export function ContactForm() {
  const params = useSearchParams();
  const topic = params.get("temat") ?? (params.get("produkt")?.startsWith("ksztaltka") ? "przemysl" : "dom");
  const product = params.get("produkt")?.replace(/-/g, " ");
  const [errors, setErrors] = useState<Errors>({});
  const [done, setDone] = useState(false);
  const form = useRef<HTMLFormElement>(null);

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    const val = (k: string) => String(d.get(k) ?? "").trim();
    const next: Errors = {};
    if (!val("imie")) next.imie = "Wpisz imię lub nazwę firmy.";
    if (!/^\S+@\S+\.\S{2,}$/.test(val("email"))) next.email = "Wpisz adres e-mail w formacie nazwa@domena.pl.";
    if (val("wiadomosc").length < 10) next.wiadomosc = "Opisz, czego potrzebujesz. Wystarczy jedno zdanie.";
    if (!d.get("zgoda")) next.zgoda = "Zaznacz zgodę, żebyśmy mogli odpowiedzieć.";
    setErrors(next);
    const first = Object.keys(next)[0];
    if (first) form.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
    else setDone(true);
  };

  if (done) return <div role="status" className="bg-tynk p-8"><p className="t-heading">Formularz działa poprawnie</p><p className="mt-3">To wersja demonstracyjna, więc wiadomość nie została wysłana. Aby skontaktować się z firmą, zadzwoń lub napisz e-mail.</p><button type="button" onClick={() => setDone(false)} className="btn btn-outline mt-6">Wróć do formularza</button></div>;

  const field = (name: keyof Errors) => ({ id: name, name, "aria-invalid": Boolean(errors[name]), "aria-describedby": errors[name] ? `${name}-blad` : undefined });
  const error = (name: keyof Errors) => errors[name] && <p id={`${name}-blad`} className="mt-1.5 text-[0.9375rem] font-medium text-zar-dark">{errors[name]}</p>;
  return (
    <form ref={form} noValidate onSubmit={submit} className="grid gap-5 sm:grid-cols-2">
      <div className="sm:col-span-2"><label htmlFor="temat" className="field-label">Czego dotyczy zapytanie</label><select key={topic} id="temat" name="temat" defaultValue={topic in TOPICS ? topic : "dom"} className="field">{Object.entries(TOPICS).map(([v, l]) => <option key={v} value={v}>{l}</option>)}</select></div>
      <div><label htmlFor="imie" className="field-label">Imię lub nazwa firmy</label><input {...field("imie")} autoComplete="name" className="field" />{error("imie")}</div>
      <div><label htmlFor="email" className="field-label">E-mail</label><input {...field("email")} type="email" autoComplete="email" className="field" />{error("email")}</div>
      <div className="sm:col-span-2"><label htmlFor="telefon" className="field-label">Telefon (opcjonalnie)</label><input id="telefon" name="telefon" type="tel" autoComplete="tel" className="field" /></div>
      <div className="sm:col-span-2"><label htmlFor="wiadomosc" className="field-label">Wiadomość</label><textarea {...field("wiadomosc")} key={product} rows={6} defaultValue={product ? `Proszę o wycenę: ${product}. ` : ""} className="field" />{error("wiadomosc")}</div>
      <div className="sm:col-span-2"><label className="flex items-start gap-3"><input {...field("zgoda")} type="checkbox" className="mt-1 size-5 shrink-0 accent-grafit" /><span>Zgadzam się na przetwarzanie danych w celu odpowiedzi na zapytanie.</span></label>{error("zgoda")}</div>
      <div className="sm:col-span-2"><button type="submit" className="btn btn-primary max-sm:w-full">Wyślij zapytanie</button></div>
    </form>
  );
}
