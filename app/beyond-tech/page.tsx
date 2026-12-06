import Link from "next/link";

export const metadata = {
  title: "Beyond Tech",
  description: "Photography, travel, poetry, 100 things in this lifetime, and the idea graveyard.",
};

const sections = [
  {
    title: "Photography",
    href: "/beyond-tech/photography",
    description: "Moments, light, and places captured through a lens.",
  },
  {
    title: "Travel",
    href: "/beyond-tech/travel",
    description: "Places visited, solo trips, and notes from the road.",
  },
  {
    title: "Poetry",
    href: "/beyond-tech/poetry",
    description: "Occasional poems and personal reflections.",
  },
  {
    title: "100 Things in This Lifetime",
    href: "/bucket-list",
    description: "Things I have done and things I still want to experience.",
  },
  {
    title: "The Idea Graveyard",
    href: "/idea-graveyard",
    description: "Ideas that lived rent-free in my head.",
  },
];

export default function BeyondTech() {
  return (
    <article className="post">
      <header className="post-header">
        <h1 className="post-title">Beyond Tech</h1>
        <p className="post-meta">What I experience outside of software.</p>
      </header>
      <div className="post-content">
        <ul className="collection-list">
          {sections.map((section) => (
            <li key={section.href} className="collection-item">
              <h2>
                <Link href={section.href}>{section.title}</Link>
              </h2>
              <p>{section.description}</p>
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}
