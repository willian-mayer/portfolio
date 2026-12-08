import Image from "next/image";
import { portfolio } from "@/data/portfolio";
import VideoCard from "@/components/VideoCard";
import Reveal from "@/components/Reveal";

export default function Home() {
  const { name, role, photo, bio, work, testimonials, contact } = portfolio;
  const links = contact.links.filter((l) => l.url);

  return (
    <main className="flex-1">
      {/* Nav */}
      <header className="sticky top-0 z-20 border-b border-white/5 bg-neutral-950/70 backdrop-blur">
        <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <a href="#top" className="font-semibold tracking-tight">
            {name}
          </a>
          <div className="flex items-center gap-6 text-sm text-neutral-400">
            <a href="#work" className="hover:text-white">
              My Work
            </a>
            <a href="#testimonials" className="hidden hover:text-white sm:inline">
              Testimonials
            </a>
            <a
              href="#contact"
              className="rounded-full bg-white px-4 py-1.5 font-medium text-neutral-950 hover:bg-neutral-200"
            >
              Contact
            </a>
          </div>
        </nav>
      </header>

      {/* Hero: photo + short description */}
      <section id="top" className="relative overflow-hidden">
        <div className="pointer-events-none absolute -top-40 left-1/2 h-[500px] w-[800px] -translate-x-1/2 rounded-full bg-gradient-to-r from-red-600/20 via-fuchsia-500/20 to-cyan-400/20 blur-3xl" />
        <Reveal>
          <div className="relative mx-auto flex max-w-6xl flex-col items-center gap-10 px-6 py-20 md:flex-row md:py-28">
          <div className="relative aspect-[3/4] w-56 shrink-0 overflow-hidden rounded-3xl shadow-2xl shadow-fuchsia-900/30 ring-1 ring-white/15 md:w-72">
              <Image
                src={photo}
                alt={`Photo of ${name}`}
                fill
                priority
                sizes="(min-width: 768px) 288px, 224px"
                className="object-cover object-top"
              />
            </div>
            <div className="text-center md:text-left">
              <p className="text-sm font-medium uppercase tracking-[0.2em] text-fuchsia-400">{role}</p>
              <h1 className="mt-3 text-4xl font-bold tracking-tight md:text-6xl">Hi, I&apos;m {name}</h1>
              <p className="mt-5 max-w-xl text-lg leading-relaxed text-neutral-300">{bio}</p>
              <div className="mt-8 flex flex-wrap justify-center gap-3 md:justify-start">
                <a
                  href="#work"
                  className="rounded-full bg-white px-6 py-3 font-medium text-neutral-950 hover:bg-neutral-200"
                >
                  Watch my work
                </a>
                <a
                  href="#contact"
                  className="rounded-full border border-white/20 px-6 py-3 font-medium hover:bg-white/5"
                >
                  About me
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* My Work (TikTok) */}
      <section id="work" className="mx-auto max-w-6xl scroll-mt-20 px-6 py-16">
        <Reveal>
          <SectionTitle eyebrow="TikTok" title="My Work" dot="bg-cyan-400" />
        </Reveal>
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-5">
          {work.slice(0, 10).map((item, i) => (
            <Reveal key={i} delay={(i % 5) * 100}>
              <VideoCard item={item} index={i} />
            </Reveal>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="mx-auto max-w-6xl scroll-mt-20 px-6 py-16">
        <Reveal>
          <SectionTitle eyebrow="Kind words" title="Testimonials" dot="bg-fuchsia-500" />
        </Reveal>
        <div className="grid gap-6 md:grid-cols-2">
          {testimonials.slice(0, 4).map((t, i) => (
            <Reveal key={i} delay={(i % 2) * 120}>
              <figure className="h-full flex flex-col justify-between rounded-2xl bg-white/[0.03] p-8 ring-1 ring-white/10">
                <svg viewBox="0 0 24 24" className="h-8 w-8 fill-fuchsia-400/70" aria-hidden>
                  <path d="M9.983 3v7.391c0 5.704-3.731 9.57-8.983 10.609l-.995-2.151c2.432-.917 3.995-3.638 3.995-5.849h-4v-10h9.983zm14.017 0v7.391c0 5.704-3.748 9.571-9 10.609l-.996-2.151c2.433-.917 3.996-3.638 3.996-5.849h-3.983v-10h9.983z" />
                </svg>
                <blockquote className="mt-4 text-lg leading-relaxed text-neutral-200">
                  &ldquo;{t.message}&rdquo;
                </blockquote>
                <figcaption className="mt-6 flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-fuchsia-600 to-cyan-500 font-semibold">
                    {t.author.charAt(0)}
                  </span>
                  <span>
                    <span className="block font-semibold">{t.author}</span>
                    {t.role && <span className="block text-sm text-neutral-400">{t.role}</span>}
                  </span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Call to action */}
      <section id="contact" className="mx-auto max-w-6xl scroll-mt-20 px-6 py-20">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-fuchsia-600/30 via-neutral-900 to-cyan-500/20 px-8 py-16 text-center ring-1 ring-white/10 md:px-16">
            <h2 className="text-3xl font-bold tracking-tight md:text-5xl">{contact.title}</h2>
            <p className="mx-auto mt-4 max-w-2xl text-lg text-neutral-300">{contact.text}</p>
            <a
              href={`mailto:${contact.email}`}
              className="mt-8 inline-block rounded-full bg-white px-8 py-4 text-lg font-semibold text-neutral-950 transition hover:scale-105 hover:bg-neutral-200"
            >
              {contact.buttonLabel}
            </a>
            <p className="mt-4 text-sm text-neutral-400">{contact.email}</p>
            {links.length > 0 && (
              <div className="mt-8 flex flex-wrap justify-center gap-3">
                {links.map((l) => (
                  <a
                    key={l.label}
                    href={l.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-full border border-white/15 px-5 py-2 text-sm text-neutral-200 hover:bg-white/10"
                  >
                    {l.label}
                  </a>
                ))}
              </div>
            )}
          </div>
        </Reveal>
      </section>

      <footer className="border-t border-white/5 py-8 text-center text-sm text-neutral-500">© {name}</footer>
    </main>
  );
}

function SectionTitle({ eyebrow, title, dot }: { eyebrow: string; title: string; dot: string }) {
  return (
    <div className="mb-10">
      <p className="flex items-center gap-2 text-sm uppercase tracking-[0.2em] text-neutral-400">
        <span className={`h-2 w-2 rounded-full ${dot}`} />
        {eyebrow}
      </p>
      <h2 className="mt-2 text-3xl font-bold tracking-tight md:text-4xl">{title}</h2>
    </div>
  );
}
