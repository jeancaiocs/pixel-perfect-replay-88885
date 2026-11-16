import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { site, whatsappUrl, mapsUrl } from "@/config/site";
import hero from "@/assets/hero-oficina.jpg";
import sobre from "@/assets/sobre-oficina.jpg";
import g1 from "@/assets/galeria-ferramentas.jpg";
import g2 from "@/assets/galeria-motor.jpg";
import g3 from "@/assets/galeria-roda.jpg";

const title = "Auto Mecânica Brasiliense | Oficina mecânica em Umuarama - PR";
const desc = "Auto Mecânica Brasiliense: oficina mecânica em Umuarama, Paraná. Av. Rondônia, 3702 - Zona VII. Atendimento pelo WhatsApp.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: desc },
      { property: "og:title", content: title },
      { property: "og:description", content: desc },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const nav = [
  { href: "#inicio", label: "Início" },
  { href: "#sobre", label: "Sobre" },
  { href: "#servicos", label: "Serviços" },
  { href: "#contato", label: "Contato" },
];

function WaIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden>
      <path d="M17.5 14.4c-.3-.1-1.7-.8-2-.9-.3-.1-.5-.1-.7.1-.2.3-.8.9-.9 1.1-.2.2-.3.2-.6.1-.3-.1-1.2-.5-2.3-1.4-.9-.8-1.4-1.7-1.6-2-.2-.3 0-.5.1-.6l.4-.5c.2-.2.2-.3.3-.5.1-.2 0-.4 0-.5l-.9-2.2c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.5s1.1 2.9 1.2 3.1c.1.2 2.1 3.2 5.1 4.5 2.5 1 3 .8 3.6.7.6-.1 1.7-.7 2-1.4.2-.7.2-1.3.2-1.4-.1-.1-.3-.2-.6-.3zM12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2c-1.5 0-3-.4-4.3-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2z" />
    </svg>
  );
}

function MapPinIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden>
      <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />
      <circle cx="12" cy="10" r="2.5" />
    </svg>
  );
}

function Index() {
  const [open, setOpen] = useState(false);
  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="fixed inset-x-0 top-0 z-40 border-b border-border bg-background/95 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
          <a href="#inicio" className="font-display text-base font-semibold leading-tight text-primary sm:text-lg">
            Auto Mecânica <span className="text-accent">Brasiliense</span>
          </a>
          <nav className="hidden items-center gap-8 md:flex">
            {nav.map((n) => (
              <a key={n.href} href={n.href} className="text-sm text-muted-foreground transition-colors hover:text-primary">{n.label}</a>
            ))}
            <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-md border border-primary px-4 py-2 text-sm font-medium text-primary transition-colors hover:bg-primary hover:text-primary-foreground">
              <WaIcon /> WhatsApp
            </a>
          </nav>
          <button onClick={() => setOpen(!open)} className="md:hidden p-2 text-primary" aria-label="Abrir menu" aria-expanded={open}>
            <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2">
              {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
            </svg>
          </button>
        </div>
        {open && (
          <nav className="border-t border-border bg-background px-5 py-4 md:hidden">
            {nav.map((n) => (
              <a key={n.href} href={n.href} onClick={() => setOpen(false)} className="block py-3 text-foreground">{n.label}</a>
            ))}
            <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="mt-2 inline-flex items-center gap-2 rounded-md bg-accent px-4 py-3 text-sm font-medium text-accent-foreground">
              <WaIcon /> Falar no WhatsApp
            </a>
          </nav>
        )}
      </header>

      <main>
        <section id="inicio" className="relative flex min-h-[88vh] items-end overflow-hidden bg-graphite pt-16">
          <img src={hero} alt="Ambiente de oficina mecânica (imagem ilustrativa)" width={1600} height={1008} className="absolute inset-0 h-full w-full object-cover opacity-55" />
          <div className="absolute inset-0 bg-gradient-to-t from-graphite via-graphite/60 to-transparent" />
          <div className="relative mx-auto w-full max-w-6xl px-5 pb-20 sm:pb-28">
            <p className="mb-4 text-sm font-medium uppercase tracking-[0.2em] text-accent">Umuarama · Paraná</p>
            <h1 className="max-w-2xl text-4xl font-semibold leading-[1.1] text-primary-foreground sm:text-6xl">
              Cuidado e atenção para o seu veículo.
            </h1>
            <p className="mt-6 max-w-lg text-lg text-graphite-foreground">
              A Auto Mecânica Brasiliense está em Umuarama para atender você e seu veículo.
            </p>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 rounded-md bg-accent px-6 py-3.5 font-medium text-accent-foreground transition-opacity hover:opacity-90">
                <WaIcon className="h-5 w-5" /> Entre em contato pelo WhatsApp
              </a>
              <a href="#sobre" className="inline-flex items-center justify-center rounded-md border border-graphite-foreground/40 px-6 py-3.5 font-medium text-primary-foreground transition-colors hover:bg-primary-foreground/10">
                Conheça a oficina
              </a>
            </div>
          </div>
        </section>

        <section id="sobre" className="py-20 sm:py-28">
          <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 md:grid-cols-[0.95fr_1.05fr] md:gap-16">
            <div>
              <p className="text-sm font-medium uppercase tracking-[0.2em] text-accent">Sobre</p>
              <h2 className="mt-3 text-3xl font-semibold text-primary sm:text-4xl">Conheça a Auto Mecânica Brasiliense</h2>
              <figure className="mt-8">
                <img
                  src={sobre}
                  alt="Mecânico trabalhando em um veículo (imagem ilustrativa)"
                  loading="lazy"
                  width={1024}
                  height={1152}
                  className="aspect-[4/3] w-full rounded-lg object-cover md:aspect-[4/5]"
                />
                <figcaption className="mt-2 text-xs text-muted-foreground">Imagem ilustrativa</figcaption>
              </figure>
            </div>
            <div className="space-y-5 text-lg leading-relaxed text-muted-foreground">
              <p>A Auto Mecânica Brasiliense fica na Av. Rondônia, em Umuarama, Paraná.</p>
              <p>Fale com a gente pelo WhatsApp para consultar o atendimento para o seu veículo ou faça uma visita à oficina.</p>
            </div>
          </div>
        </section>

        <section id="servicos" className="bg-secondary py-20 sm:py-28">
          <div className="mx-auto max-w-6xl px-5">
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-accent">Serviços</p>
            <h2 className="mt-3 max-w-xl text-3xl font-semibold text-primary sm:text-4xl">Atendimento e manutenção automotiva</h2>
            <ol className="mt-12 grid gap-5 md:grid-cols-2">
              {site.servicos.map((s, i) => (
                <li key={s.titulo} className="rounded-lg border border-border bg-card p-7 shadow-sm sm:p-8">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-md bg-secondary font-display text-sm font-semibold text-accent">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-6 text-2xl font-semibold text-primary">{s.titulo}</h3>
                  <p className="mt-3 leading-relaxed text-muted-foreground">{s.texto}</p>
                </li>
              ))}
            </ol>
            <div className="mt-6 flex flex-col gap-5 rounded-lg border border-border bg-card p-6 sm:flex-row sm:items-center sm:justify-between sm:p-7">
              <p className="max-w-xl text-lg font-medium text-primary">Entre em contato para consultar os serviços disponíveis.</p>
              <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="inline-flex shrink-0 items-center justify-center gap-2 rounded-md bg-primary px-5 py-3 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90">
                <WaIcon /> Consultar pelo WhatsApp
              </a>
            </div>
          </div>
        </section>

        <section className="py-24 sm:py-32" aria-labelledby="galeria">
          <div className="mx-auto max-w-6xl px-5">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <h2 id="galeria" className="text-3xl font-semibold text-primary sm:text-4xl">Galeria</h2>
              <p className="text-sm text-muted-foreground">Imagens ilustrativas. Em breve, fotos da nossa oficina.</p>
            </div>
            <div className="mt-10 grid grid-cols-2 gap-3 md:grid-cols-3">
              {[{ src: g1, alt: "Ferramentas de oficina" }, { src: g2, alt: "Inspeção de motor" }, { src: g3, alt: "Roda e freio de veículo" }].map((g, i) => (
                <img key={g.alt} src={g.src} alt={`${g.alt} (imagem ilustrativa)`} loading="lazy" width={1024} height={1024} className={`aspect-square w-full rounded-md object-cover ${i === 2 ? "col-span-2 aspect-[2/1] md:col-span-1 md:aspect-square" : ""}`} />
              ))}
            </div>
          </div>
        </section>

        <section id="contato" className="bg-primary pt-24 pb-32 text-primary-foreground sm:py-32">
          <div className="mx-auto grid max-w-6xl gap-14 px-5 md:grid-cols-2">
            <div>
              <h2 className="text-3xl font-semibold sm:text-4xl">Precisa de atendimento para seu veículo?</h2>
              <p className="mt-5 max-w-md text-lg text-primary-foreground/75">Chame no WhatsApp e fale diretamente com a oficina.</p>
              <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="mt-10 inline-flex items-center gap-2 rounded-md bg-accent px-6 py-3.5 font-medium text-accent-foreground transition-opacity hover:opacity-90">
                <WaIcon className="h-5 w-5" /> {site.telefoneExibicao}
              </a>
            </div>
            <dl className="space-y-8">
              <div>
                <dt className="text-sm uppercase tracking-[0.2em] text-accent">Endereço</dt>
                <dd className="mt-2 text-lg">
                  <a href={mapsUrl} target="_blank" rel="noopener noreferrer" className="underline-offset-4 hover:underline">{site.endereco}</a>
                  <div>
                    <a href={mapsUrl} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex items-center gap-2 rounded-md border border-primary-foreground/25 px-4 py-2.5 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary-foreground/10">
                      <MapPinIcon /> Ver localização no Google Maps
                    </a>
                  </div>
                </dd>
              </div>
              <div>
                <dt className="text-sm uppercase tracking-[0.2em] text-accent">Horário de funcionamento</dt>
                <dd className="mt-3 divide-y divide-primary-foreground/15">
                  {site.horarios.map((h) => (
                    <div key={h.dia} className="flex justify-between py-2.5"><span>{h.dia}</span><span className="text-primary-foreground/75">{h.hora}</span></div>
                  ))}
                </dd>
              </div>
            </dl>
          </div>
        </section>
      </main>

      <footer className="bg-graphite py-12 text-sm text-graphite-foreground">
        <div className="mx-auto grid max-w-6xl gap-8 px-5 sm:grid-cols-3">
          <div>
            <p className="font-display text-base font-semibold text-primary-foreground">{site.nome}</p>
            <p className="mt-2 opacity-70">{site.enderecoCurto}</p>
          </div>
          <div className="opacity-80">
            {site.horarios.map((h) => <p key={h.dia}>{h.dia}: {h.hora}</p>)}
          </div>
          <div className="sm:text-right">
            <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-accent hover:underline"><WaIcon /> WhatsApp</a>
          </div>
        </div>
        <p className="mx-auto mt-10 max-w-6xl px-5 opacity-50">© {new Date().getFullYear()} {site.nome}. Todos os direitos reservados.</p>
      </footer>

      <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" aria-label="Falar no WhatsApp" className="fixed bottom-5 right-5 z-50 flex h-12 w-12 items-center justify-center rounded-full bg-accent text-accent-foreground shadow-lg transition-transform hover:scale-105">
        <WaIcon className="h-6 w-6" />
      </a>
    </div>
  );
}
