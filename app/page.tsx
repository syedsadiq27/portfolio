import Link from "next/link";
import { site } from "@/lib/site";

export default function Home() {
  return (
    <article className="post">
      <h1 className="sr-only">{site.name}</h1>

      <div className="post-content">
        <p>
          <a
            href="https://www.instagram.com/syedsadiq__/"
            target="_blank"
            rel="noreferrer"
            aria-label={`${site.name} on Instagram`}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="profile-avatar" src={site.photo} alt={site.name} />
          </a>
        </p>

        <p>
          I&apos;m {site.name}, a software engineer, builder, and curious explorer of how
          things work.
        </p>

        <p>
          Over the past decade, I&apos;ve worked across e-commerce, distributed systems,
          cloud infrastructure, and artificial intelligence. My recent work focuses on
          building AI systems that operate reliably in production — agentic platforms, LLM
          infrastructure, evaluation frameworks, and developer tools.
        </p>

        <p>
          Outside of work, I enjoy building <Link href="/projects">products</Link> from
          scratch. Some become useful tools, some remain{" "}
          <Link href="/experiments">experiments</Link>, and others simply teach me something
          unexpected. I&apos;m particularly interested in intelligent systems, economic
          simulations, and the intersection of technology and human behavior.
        </p>

        <p>
          I enjoy understanding things from first principles, challenging existing
          assumptions, and exploring problems that don&apos;t have obvious answers.
        </p>

        <p>
          Beyond technology, I enjoy traveling, hiking, photography, science fiction,
          philosophy, and occasionally writing poetry. I&apos;m fascinated by civilizations,
          human progress, time, and the possibilities of the future.
        </p>

        <p>
          This website is my little corner of the internet — a living collection of my{" "}
          <Link href="/projects">work</Link>, <Link href="/blogs">ideas</Link>,{" "}
          <Link href="/experiments">experiments</Link>, discoveries, and{" "}
          <Link href="/beyond-tech">experiences</Link>. It&apos;s a place to document not
          just what I&apos;ve accomplished, but what I&apos;m becoming.
        </p>

        <p>
          You can find me on <a href="https://github.com/syedsadiq27">GitHub</a>,{" "}
          <a href="https://www.linkedin.com/in/syed-sadiq-0952ab8a/">LinkedIn</a>, and{" "}
          <a href="https://www.instagram.com/syedsadiq__/">Instagram</a>, or{" "}
          <a href={`mailto:${site.email}`}>reach out</a> if you have an interesting idea to
          explore.
        </p>
      </div>
    </article>
  );
}
