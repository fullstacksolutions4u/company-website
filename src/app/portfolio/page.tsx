import type { Metadata } from "next";
import Image from "next/image";
import Icon from "@/components/Icon";
import { Container, PrimaryButton } from "@/components/ui";
import { projects, company } from "@/lib/data";

export const metadata: Metadata = {
  title: "Portfolio",
  description: `Websites and web apps built by ${company.name}.`,
};

export default function PortfolioPage() {
  return (
    <>
      <section className="pt-12 pb-10 sm:pt-16 sm:pb-14">
        <Container className="text-center">
          <h1 className="font-serif text-2xl font-bold tracking-tight text-foreground sm:text-4xl md:text-5xl">
            Work we&apos;ve designed and built
          </h1>
          <div aria-hidden="true" className="mx-auto mt-5 h-0.5 w-16 rounded-full bg-accent" />
        </Container>
      </section>

      <section className="pb-24">
        <Container>
          <ul className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {projects.map((project) => (
              <li key={project.slug} id={project.slug} className="scroll-mt-24">
                <a
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex h-full flex-col overflow-hidden rounded-3xl border border-border bg-surface transition duration-300 hover:-translate-y-1.5 hover:border-accent/30 hover:shadow-[0_24px_60px_rgba(0,0,0,0.12)]"
                >
                  {/* Screenshot in a browser-style frame */}
                  <div className="border-b border-border bg-surface-2 px-4 pt-4">
                    <div className="overflow-hidden rounded-t-xl border border-b-0 border-border bg-surface shadow-[0_8px_30px_rgba(0,0,0,0.08)]">
                      <div aria-hidden="true" className="flex gap-1.5 border-b border-border px-3 py-2.5">
                        <span className="h-2 w-2 rounded-full bg-border" />
                        <span className="h-2 w-2 rounded-full bg-border" />
                        <span className="h-2 w-2 rounded-full bg-border" />
                      </div>
                      <div className="overflow-hidden">
                        <Image
                          src={`/projects/${project.slug}.webp`}
                          alt={`${project.title} home page`}
                          width={960}
                          height={600}
                          className="w-full transition duration-500 group-hover:scale-[1.04]"
                          style={{ filter: "none" }} // screenshots keep their colour, unlike site photography
                        />
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-1 items-start justify-between gap-4 p-6">
                    <div>
                      <span className="text-xs font-semibold uppercase tracking-wider text-muted">
                        {project.category}
                      </span>
                      <h2 className="mt-2 font-serif text-2xl font-semibold text-foreground">
                        {project.title}
                      </h2>
                      <p className="mt-3 text-sm leading-6 text-muted">{project.description}</p>
                    </div>
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-border text-foreground transition duration-300 group-hover:border-accent group-hover:bg-accent group-hover:text-background">
                      <Icon name="arrowRight" className="h-4 w-4 -rotate-45" />
                      <span className="sr-only">Visit live site (opens in a new tab)</span>
                    </span>
                  </div>
                </a>
              </li>
            ))}
          </ul>

          <div className="mt-20 flex flex-col items-center gap-6 rounded-3xl border border-border bg-gradient-to-br from-surface to-surface-2 px-8 py-12 text-center md:flex-row md:justify-between md:px-12 md:text-left">
            <div>
              <h2 className="font-serif text-2xl font-semibold text-foreground sm:text-3xl">
                Let&apos;s build your next product
              </h2>
              <p className="mt-2 text-sm leading-6 text-muted">
                Whatever stage your idea is at, we can help you scope, build, and launch it.
              </p>
            </div>
            <PrimaryButton href="/contact" className="shrink-0">
              Start a Conversation
            </PrimaryButton>
          </div>
        </Container>
      </section>
    </>
  );
}
