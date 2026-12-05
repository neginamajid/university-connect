import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Moon, Sun, MapPin, Phone, Globe, Facebook, BookOpen, Briefcase, GraduationCap, Download } from "lucide-react";
import { DICT, LANGS, isRtl, type Lang } from "@/lib/i18n";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Bayan Institute of Higher Education — Economics & Management" },
      { name: "description", content: "Faculty of Economics and Management at Bayan Institute of Higher Education (BIHE), Kabul, Afghanistan." },
      { property: "og:title", content: "Bayan Institute of Higher Education" },
      { property: "og:description", content: "Faculty of Economics and Management, Kabul, Afghanistan." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const FB = "https://www.facebook.com/profile.php?id=100064153179705";
const PHONE = "+93 79 706 5282";

type InstallEvent = Event & { prompt: () => Promise<void> };

function Index() {
  const [lang, setLang] = useState<Lang>("en");
  const [dark, setDark] = useState(false);
  const [install, setInstall] = useState<InstallEvent | null>(null);
  const t = DICT[lang];

  useEffect(() => {
    const l = localStorage.getItem("lang");
    if (l === "en" || l === "fa" || l === "ps") setLang(l);
    const th = localStorage.getItem("theme");
    setDark(th ? th === "dark" : window.matchMedia("(prefers-color-scheme: dark)").matches);
    const h = (e: Event) => { e.preventDefault(); setInstall(e as InstallEvent); };
    window.addEventListener("beforeinstallprompt", h);
    return () => window.removeEventListener("beforeinstallprompt", h);
  }, []);
  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = isRtl(lang) ? "rtl" : "ltr";
    localStorage.setItem("lang", lang);
  }, [lang]);
  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
    localStorage.setItem("theme", dark ? "dark" : "light");
  }, [dark]);

  const icons = [BookOpen, Briefcase, GraduationCap];

  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-20 border-b border-border bg-background/85 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center gap-3 px-4 py-3">
          <a href="#top" className="flex min-w-0 items-center gap-3">
            <img src="/logo-192.png" alt="Bayan logo" width={40} height={40} className="h-10 w-10 shrink-0 rounded-md" />
            <div className="min-w-0 leading-tight">
              <div className="truncate font-display text-sm font-bold sm:text-base">{t.uni}</div>
              <div className="hidden truncate text-xs text-muted-foreground sm:block">{t.faculty}</div>
            </div>
          </a>
          <nav className="ms-auto hidden gap-6 text-sm font-medium md:flex">
            {(["about", "programs", "life", "contact"] as const).map((k) => (
              <a key={k} href={`#${k}`} className="text-muted-foreground transition-colors hover:text-primary">{t.nav[k]}</a>
            ))}
          </nav>
          <div className="ms-auto flex shrink-0 items-center gap-2 md:ms-4">
            <select aria-label="Language" value={lang} onChange={(e) => setLang(e.target.value as Lang)}
              className="rounded-md border border-input bg-card px-2 py-1.5 text-sm">
              {LANGS.map((l) => <option key={l.code} value={l.code}>{l.label}</option>)}
            </select>
            <button aria-label="Toggle dark mode" onClick={() => setDark((d) => !d)}
              className="rounded-md border border-input bg-card p-2 hover:bg-secondary">
              {dark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>
          </div>
        </div>
      </header>

      <section id="top" className="relative overflow-hidden bg-hero text-hero-foreground">
        <div className="absolute -end-24 -top-24 h-96 w-96 rounded-full bg-accent/20 blur-3xl" />
        <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-4 py-20 md:grid-cols-[1.4fr_1fr] md:py-28">
          <div>
            <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-accent">{t.tagline}</p>
            <h1 className="font-display text-4xl font-bold leading-tight md:text-6xl">{t.heroTitle}</h1>
            <p className="mt-6 max-w-xl text-lg opacity-85">{t.heroText}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#contact" className="rounded-md bg-accent px-5 py-3 font-semibold text-accent-foreground hover:opacity-90">{t.apply}</a>
              <a href="#programs" className="rounded-md border border-hero-foreground/30 px-5 py-3 font-semibold hover:bg-hero-foreground/10">{t.explore}</a>
              {install && (
                <button onClick={() => { void install.prompt(); setInstall(null); }}
                  className="inline-flex items-center gap-2 rounded-md border border-hero-foreground/30 px-5 py-3 font-semibold hover:bg-hero-foreground/10">
                  <Download className="h-4 w-4" />{t.install}
                </button>
              )}
            </div>
          </div>
          <img src="/logo-512.png" alt={t.uni} width={320} height={320} fetchPriority="high"
            className="mx-auto w-56 rounded-2xl shadow-2xl ring-4 ring-accent/40 md:w-80" />
        </div>
        <div className="relative border-t border-hero-foreground/15">
          <div className="mx-auto grid max-w-6xl grid-cols-3 px-4 py-6 text-center">
            {t.stats.map(([n, l]) => (
              <div key={l}><div className="font-display text-2xl font-bold text-accent md:text-3xl">{n}</div><div className="text-xs opacity-75 md:text-sm">{l}</div></div>
            ))}
          </div>
        </div>
      </section>

      <section id="about" className="mx-auto max-w-4xl px-4 py-20 text-center">
        <h2 className="font-display text-3xl font-bold text-primary md:text-4xl">{t.aboutTitle}</h2>
        <p className="mt-6 text-lg leading-relaxed text-muted-foreground">{t.aboutText}</p>
      </section>

      <section id="programs" className="bg-secondary/60 py-20">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="text-center font-display text-3xl font-bold text-primary md:text-4xl">{t.programsTitle}</h2>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {t.programs.map(([title, text], i) => {
              const Icon = icons[i] ?? BookOpen;
              return (
                <div key={title} className="rounded-xl border border-border bg-card p-7 shadow-sm transition-shadow hover:shadow-lg">
                  <div className="mb-5 inline-flex rounded-lg bg-primary/10 p-3 text-primary"><Icon className="h-6 w-6" /></div>
                  <h3 className="font-display text-xl font-bold">{title}</h3>
                  <p className="mt-3 text-muted-foreground">{text}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section id="life" className="mx-auto max-w-6xl px-4 py-20">
        <h2 className="text-center font-display text-3xl font-bold text-primary md:text-4xl">{t.lifeTitle}</h2>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {t.life.map(([title, text]) => (
            <div key={title} className="border-s-4 border-accent ps-5">
              <h3 className="font-display text-lg font-bold">{title}</h3>
              <p className="mt-2 text-muted-foreground">{text}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="contact" className="bg-hero py-20 text-hero-foreground">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="text-center font-display text-3xl font-bold md:text-4xl">{t.contactTitle}</h2>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { Icon: MapPin, label: t.address, value: t.addressVal, href: "https://maps.google.com/?q=Kabul" },
              { Icon: Phone, label: t.phone, value: PHONE, href: "tel:+93797065282" },
              { Icon: Globe, label: t.website, value: "bihe.edu.com", href: "http://www.bihe.edu.com" },
              { Icon: Facebook, label: t.facebook, value: "Facebook", href: FB },
            ].map(({ Icon, label, value, href }) => (
              <a key={label} href={href} target="_blank" rel="noreferrer"
                className="rounded-xl border border-hero-foreground/15 bg-hero-foreground/5 p-6 transition-colors hover:bg-hero-foreground/10">
                <Icon className="h-6 w-6 text-accent" />
                <div className="mt-4 text-sm opacity-70">{label}</div>
                <div className="mt-1 font-semibold" dir="ltr">{value}</div>
              </a>
            ))}
          </div>
        </div>
      </section>

      <footer className="border-t border-border py-8 text-center text-sm text-muted-foreground">
        © {new Date().getFullYear()} {t.uni} — {t.faculty}. {t.rights}
      </footer>
    </div>
  );
}
