import { createFileRoute } from "@tanstack/react-router";
import { CalendarCheck, MapPin, Navigation } from "lucide-react";

import { InstagramIcon, WhatsAppIcon } from "@/components/brand-icons";
import { LinkButton } from "@/components/link-button";
import { ProfilePhoto } from "@/components/profile-photo";
import { profile } from "@/data/profile";

const title = "Gustavo Ribeiro | Barbeiro em Anápolis - GO";
const description =
  "Agende seu horário com Gustavo Ribeiro, barbeiro na Barbearia Olliver's, em Anápolis - GO. Seu estilo começa aqui.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "profile" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-background">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[32rem] bg-page-glow"
      />
      <div className="relative mx-auto flex min-h-screen w-full max-w-md flex-col px-5 pt-12 pb-8 sm:pt-16">
        <header className="text-center motion-safe:animate-rise">
          <ProfilePhoto />
          <h1 className="mt-6 font-display text-5xl leading-none font-semibold tracking-tight text-foreground">
            {profile.name}
          </h1>
          <p className="mt-4 text-xs font-semibold tracking-[0.28em] text-primary uppercase">
            {profile.role}
          </p>
          <p className="mt-2 text-sm text-muted-foreground">
            {profile.business} · {profile.city}
          </p>
          <p className="mt-5 font-display text-2xl text-foreground italic">{profile.tagline}</p>
        </header>

        <main className="mt-9 flex flex-col gap-3 motion-safe:animate-rise-late">
          <nav aria-label="Links de contato" className="flex flex-col gap-3">
            <LinkButton
              variant="primary"
              href={profile.bookingUrl}
              label="Agendar com Gustavo"
              hint="Escolha seu horário online"
              icon={<CalendarCheck aria-hidden="true" className="size-5" />}
            />
            <LinkButton
              href={profile.whatsappUrl}
              label="WhatsApp"
              hint={profile.phoneDisplay}
              icon={<WhatsAppIcon className="size-5" />}
            />
            <LinkButton
              href={profile.instagramUrl}
              label="Instagram"
              hint={profile.instagramHandle}
              icon={<InstagramIcon className="size-5" />}
            />
          </nav>

          <section
            aria-labelledby="local"
            className="mt-3 rounded-3xl border border-border bg-linear-to-br from-secondary to-card p-5"
          >
            <div className="grid grid-cols-[auto_minmax(0,1fr)] gap-4">
              <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-accent text-primary">
                <MapPin aria-hidden="true" className="size-5" />
              </span>
              <div className="min-w-0">
                <p className="text-xs font-semibold tracking-[0.2em] text-muted-foreground uppercase">
                  Onde atendo
                </p>
                <h2 id="local" className="mt-1 text-lg font-semibold text-foreground">
                  {profile.business}
                </h2>
                <address className="mt-1 text-sm leading-relaxed text-muted-foreground not-italic">
                  {profile.address}
                </address>
              </div>
            </div>
            <a
              href={profile.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Como chegar (abre o Google Maps em nova aba)"
              className="mt-5 flex min-h-12 items-center justify-center gap-2 rounded-xl border border-primary/40 px-4 text-sm font-semibold text-primary transition duration-200 outline-hidden hover:bg-primary hover:text-primary-foreground focus-visible:ring-3 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
            >
              <Navigation aria-hidden="true" className="size-4" />
              Como chegar
            </a>
          </section>
        </main>

        <footer className="mt-auto pt-10 text-center text-sm text-muted-foreground">
          <a
            href={profile.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-sm font-semibold text-foreground underline-offset-4 outline-hidden hover:text-primary hover:underline focus-visible:ring-3 focus-visible:ring-ring"
          >
            {profile.instagramHandle}
          </a>
          <p className="mt-2">
            {profile.name} · Barbeiro · {profile.business}
          </p>
          <p className="mt-1">
            {profile.city} · {profile.phoneDisplay}
          </p>
        </footer>
      </div>
    </div>
  );
}
