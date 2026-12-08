import type { Metadata } from "next";
import ProjectGrid from "@/components/ProjectGrid";
import { Container, PrimaryButton } from "@/components/ui";
import { company } from "@/lib/data";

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
          <ProjectGrid />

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
