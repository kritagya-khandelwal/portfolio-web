import Image from 'next/image';
import dynamic from 'next/dynamic';
import { figures } from '@/components/Figures';
import JumpLinks from '@/components/JumpLinks';
import Scene from '@/components/Scene';
import SiteNav from '@/components/SiteNav';
import ThemeToggle from '@/components/ThemeToggle';
import Timeline from '@/components/Timeline';
import { config } from '@/config';
import { nav, projectId, roleId } from '@/lib/anchors';
import data from '@/data/portfolio.json';
import portrait from '../../public/img/portrait.jpg';

const ChatWidget = config.features.chat
  ? dynamic(() => import('@/components/features/ChatWidget'))
  : null;

// Regenerate daily so the current role's span reaches today.
export const revalidate = 86400;

type Project = {
  title: string;
  description: string;
  tech: string;
  image?: string;
  links: { label: string; url: string }[];
};
type Certificate = (typeof data.certificates)[number];

const projects: Project[] = data.projects;

function Out({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className="link">
      {children}
    </a>
  );
}

// Turns [text](#id) in the data into links to that work or project on the page.
function Linked({ text }: { text: string }) {
  return text.split(/(\[[^\]]+\]\(#[^)]+\))/).map((part, i) => {
    const link = part.match(/^\[(.+)\]\((#.+)\)$/);
    return link ? (
      <a key={i} href={link[2]} className="link">
        {link[1]}
      </a>
    ) : (
      part
    );
  });
}

function ProjectText({ project }: { project: Project }) {
  return (
    <div>
      <h3 className="display text-4xl text-ink sm:text-5xl">{project.title}</h3>
      <p className="mt-4 max-w-[32rem] text-lg leading-snug">
        {project.description}
      </p>
      <p className="mt-3 font-medium">{project.tech}</p>
      <p className="mt-3 flex gap-5 font-medium">
        {project.links.map((item) => (
          <Out key={item.url} href={item.url}>
            {item.label}
          </Out>
        ))}
      </p>
    </div>
  );
}

function More({
  count,
  noun,
  children,
}: {
  count: number;
  noun: string;
  children: React.ReactNode;
}) {
  return (
    <details className="more">
      <summary>
        <span className="all">
          Show {count} more {noun}
        </span>
        <span className="less">Show fewer {noun}</span>
      </summary>
      <div className="pt-14">{children}</div>
    </details>
  );
}

function ProjectGrid({ items }: { items: Project[] }) {
  return (
    <ul className="grid gap-x-10 gap-y-16 md:grid-cols-2">
      {items.map((project) => (
        <li
          key={project.title}
          id={projectId(project.title)}
          tabIndex={-1}
          className="entry"
        >
          {project.image && (
            <a
              href={project.links[0].url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${project.title}: ${project.links[0].label}`}
              className="thumb mb-6"
            >
              <Image src={project.image} alt="" fill unoptimized />
            </a>
          )}
          <ProjectText project={project} />
        </li>
      ))}
    </ul>
  );
}

function CertificateGrid({ items }: { items: Certificate[] }) {
  return (
    <ul className="grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
      {items.map((item) => (
        <li key={item.title}>
          <a
            href={item.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group block"
          >
            <span className="print aspect-[4/3] border-2 border-faint">
              <Image
                src={item.image}
                alt=""
                fill
                sizes="(min-width: 1024px) 22vw, (min-width: 640px) 46vw, 100vw"
                className="bg-white object-contain"
              />
            </span>
            <span className="mt-4 block text-lg font-semibold leading-snug decoration-hot decoration-2 underline-offset-4 group-hover:underline">
              {item.title}
            </span>
          </a>
          <p className="mt-1">
            {item.issuer}, {item.date}
          </p>
          {item.note && <p className="font-semibold">{item.note}</p>}
        </li>
      ))}
    </ul>
  );
}

const heading = 'display text-[clamp(2.6rem,4.2vw,4.5rem)] text-ink';

export default function Home() {
  return (
    <>
      <SiteNav name={data.name} />
      <div id="top" className="grid lg:min-h-svh lg:grid-cols-[7fr_5fr]">
        <div className="wrap flex flex-col pb-10">
          <header
            id="hero-nav"
            className="flex items-start justify-between gap-6 py-6"
          >
            <nav
              aria-label="Sections"
              className="flex flex-wrap gap-x-5 gap-y-1 font-medium"
            >
              {nav.map(([label, href]) => (
                <a
                  key={href}
                  href={href}
                  className="underline-offset-4 hover:underline"
                >
                  {label}
                </a>
              ))}
            </nav>
            <ThemeToggle />
          </header>
          <div className="mt-8 lg:my-auto">
            <h1 className="display text-[clamp(4.2rem,10vw,14rem)] text-deep">
              {data.name.split(' ').map((word) => (
                <span key={word} className="block">
                  {word}
                </span>
              ))}
            </h1>
            <p className="mt-8 max-w-[31rem] text-xl font-medium leading-snug lg:text-2xl">
              {data.intro[0]}
            </p>
            <ul className="mt-5 space-y-1.5 text-lg leading-snug">
              {data.proof.map((line) => (
                <li key={line}>
                  <Linked text={line} />
                </li>
              ))}
            </ul>
            <p className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-lg font-medium">
              <Out href={data.resume}>Résumé</Out>
              <a href={`mailto:${data.email}`} className="link">
                Email
              </a>
              {data.links.slice(0, 2).map((item) => (
                <Out key={item.url} href={item.url}>
                  {item.label}
                </Out>
              ))}
            </p>
          </div>
        </div>
        <div className="relative h-[110vw] max-h-[40rem] lg:h-auto lg:max-h-none">
          <Image
            src={portrait}
            alt={data.name}
            fill
            preload
            placeholder="blur"
            sizes="(min-width: 1024px) 42vw, 100vw"
            className="object-cover"
          />
        </div>
      </div>

      <div id="work">
        <h2 className="sr-only">Selected work at Yubi</h2>
        {data.work.map((item, i) => {
          const Figure = figures[i];
          return (
            <Scene
              key={item.id}
              id={item.id}
              text={
                <>
                  <h3 className="display text-balance text-[clamp(2.6rem,5vw,6.5rem)] text-ink">
                    {item.title}
                  </h3>
                  <p className="mt-5 max-w-[27rem] text-lg leading-snug lg:text-xl">
                    {item.description}
                  </p>
                </>
              }
              figure={<Figure />}
            />
          );
        })}
      </div>

      <main>
        <section id="experience" className="wrap bg-panel py-28">
          <h2 className={heading}>Experience</h2>
          <JumpLinks>
            <Timeline />
            <ol className="mt-16 space-y-20">
              {data.experience.map((job) => (
                <li
                  key={job.duration}
                  id={roleId(job.company, job.start)}
                  tabIndex={-1}
                  className="entry grid gap-x-10 gap-y-5 lg:grid-cols-[21rem_1fr]"
                >
                  <p className="text-lg">{job.duration}</p>
                  <div className="max-w-[42rem]">
                    <h3 className="text-2xl font-semibold leading-tight">
                      {job.position}, <Out href={job.url}>{job.company}</Out>
                    </h3>
                    <ul className="mt-4 space-y-2 text-lg leading-snug">
                      {job.points.map((point) => (
                        <li key={point}>
                          <Linked text={point} />
                        </li>
                      ))}
                    </ul>
                    <p className="mt-4">
                      <span className="font-semibold">Built with</span>{' '}
                      {job.tech}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
            <More count={data.internships.length} noun="internships">
              <ol className="space-y-16">
                {data.internships.map((item) => (
                  <li
                    key={item.company}
                    id={roleId(item.company, item.start)}
                    tabIndex={-1}
                    className="entry grid gap-x-10 gap-y-4 lg:grid-cols-[21rem_1fr]"
                  >
                    <p className="text-lg">{item.duration}</p>
                    <div className="max-w-[42rem]">
                      <h3 className="text-xl font-semibold leading-tight">
                        Intern, <Out href={item.url}>{item.company}</Out>
                      </h3>
                      <p className="mt-3 text-lg leading-snug">
                        <Linked text={item.summary} />
                      </p>
                      <p className="mt-3">
                        <span className="font-semibold">Built with</span>{' '}
                        {item.tech}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </More>
          </JumpLinks>
        </section>

        <section id="projects" className="wrap py-28">
          <h2 className={`${heading} mb-14`}>Projects</h2>
          <ProjectGrid items={projects.slice(0, 4)} />
          <More count={projects.length - 4} noun="projects">
            <ProjectGrid items={projects.slice(4)} />
          </More>
        </section>

        <section id="skills" className="wrap bg-panel py-28">
          <h2 className={heading}>Skills</h2>
          <dl className="mt-14 space-y-10">
            {data.skills.map((skill) => (
              <div
                key={skill.title}
                className="grid gap-x-10 gap-y-2 lg:grid-cols-[21rem_1fr]"
              >
                <dt className="text-2xl font-semibold">{skill.title}</dt>
                <dd className="max-w-[42rem] text-lg leading-snug">
                  {skill.description}
                  <span className="mt-2 block font-semibold">
                    {skill.tools}
                  </span>
                </dd>
              </div>
            ))}
          </dl>
        </section>

        <section id="writing" className="wrap py-28">
          <h2 className={heading}>Writing</h2>
          <ul className="mt-14">
            {data.writing.map((post) => (
              <li key={post.url}>
                <a
                  href={post.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group grid items-center gap-x-10 gap-y-5 py-6 sm:grid-cols-[18rem_1fr] lg:grid-cols-[21rem_1fr]"
                >
                  <span className="print aspect-[16/9]">
                    <Image
                      src={post.image}
                      alt=""
                      fill
                      sizes="(min-width: 640px) 21rem, 100vw"
                      className="bg-white object-contain"
                    />
                  </span>
                  <span className="max-w-[46rem]">
                    <span className="block text-2xl font-semibold leading-tight decoration-hot decoration-4 underline-offset-8 group-hover:underline lg:text-3xl">
                      {post.title}
                    </span>
                    <span className="mt-3 block text-lg leading-snug">
                      {post.description}
                    </span>
                    <span className="mt-3 block">
                      {post.date}, {post.read}. {post.tags}
                    </span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
          <p className="mt-8 text-lg font-medium">
            <Out href="https://medium.com/@kritagya.0398">
              Read all articles on Medium
            </Out>
          </p>
        </section>

        <section id="certificates" className="wrap bg-panel py-28">
          <h2 className={`${heading} mb-14`}>Certificates</h2>
          <CertificateGrid items={data.certificates.slice(0, 4)} />
          <More count={data.certificates.length - 4} noun="certificates">
            <CertificateGrid items={data.certificates.slice(4)} />
          </More>
        </section>
      </main>

      <footer id="contact" className="wrap bg-footer py-20 text-[#f0f0ee]">
        <a
          href={`mailto:${data.email}`}
          className="display block text-[clamp(1.9rem,7.6vw,9rem)] decoration-hot decoration-4 underline-offset-[0.12em] hover:underline"
        >
          {data.email}
        </a>
        <div className="mt-14 flex flex-wrap justify-between gap-x-10 gap-y-3 font-medium">
          <p>
            © {new Date().getFullYear()} {data.name}
          </p>
          <ThemeToggle />
          <p className="flex flex-wrap gap-x-5 gap-y-2">
            <Out href={data.resume}>Résumé</Out>
            {data.social.map((item) => (
              <Out key={item.url} href={item.url}>
                {item.label}
              </Out>
            ))}
          </p>
        </div>
      </footer>
      {ChatWidget && <ChatWidget />}
    </>
  );
}
