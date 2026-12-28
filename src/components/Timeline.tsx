import data from '@/data/portfolio.json';
import { projectId, roleId } from '@/lib/anchors';

type Row = { id: string; label: string; detail?: string; start: string; end: string | null };
type Dated = { title: string; short?: string; start?: string; end?: string };

const month = (value: string) => {
  const [y, m] = value.split('-').map(Number);
  return y * 12 + m - 1;
};
const byStart = (a: Row, b: Row) => month(a.start) - month(b.start);

const roles: Row[] = [...data.experience, ...data.internships]
  .map((job) => ({
    id: roleId(job.company, job.start),
    label: job.company,
    detail: 'position' in job ? job.position : 'Intern',
    start: job.start,
    end: job.end,
  }))
  .sort(byStart);

const all: Dated[] = data.projects;
const projects: Row[] = all
  .flatMap((p) =>
    p.start ? [{ id: projectId(p.title), label: p.short ?? p.title, start: p.start, end: p.end ?? p.start }] : [],
  )
  .sort(byStart);
const undated = all.filter((p) => !p.start);

// Roles and projects on one shared time axis, like a trace. Every row is a link.
export default function Timeline() {
  const now = new Date();
  const end = now.getFullYear() * 12 + now.getMonth() + 1;
  const first = 2019 * 12;
  const at = (m: number) => ((m - first) / (end - first)) * 100;
  const years = Array.from({ length: now.getFullYear() - 2019 + 1 }, (_, i) => 2019 + i);

  const row = (item: Row, project: boolean) => {
    const from = month(item.start);
    const to = item.end ? month(item.end) + 1 : end;
    const point = project && item.start === item.end;
    const left = at(from) > 55;
    return (
      <li key={item.id}>
        <a href={`#${item.id}`} className="timeline-row">
          {point ? (
            <span className="timeline-point" style={{ left: `${at(from + 0.5)}%` }} />
          ) : (
            <span
              className={`timeline-bar ${project ? 'timeline-hollow' : item.end ? '' : 'timeline-now'}`}
              style={{ left: `${at(from)}%`, width: `${at(to) - at(from)}%` }}
            />
          )}
          <span className="timeline-label" style={left ? { right: `${100 - at(from)}%` } : { left: `${at(to)}%` }}>
            {item.label}
            {item.detail && <span className="max-sm:hidden">, {item.detail}</span>}
            {item.detail?.startsWith('Senior') && <span className="sm:hidden">, Senior</span>}
          </span>
        </a>
      </li>
    );
  };

  return (
    <>
      <div className="timeline">
        {years.map((y) => (
          <span
            key={y}
            aria-hidden="true"
            className={`timeline-year ${y % 2 ? '' : 'max-sm:hidden'}`}
            style={{ left: `${at(y * 12)}%` }}
          >
            {y}
          </span>
        ))}
        <div className="relative pt-12">
          <ul aria-label="Roles">{roles.map((item) => row(item, false))}</ul>
          <details className="more">
            <summary>
              <span className="all">Show projects</span>
              <span className="less">Hide projects</span>
            </summary>
            <ul aria-label="Projects">{projects.map((item) => row(item, true))}</ul>
            <p className="relative mt-4 bg-panel">
              Diamonds mark projects by their earliest dated record.
              {undated.length > 0 && (
                <>
                  {' '}
                  Not dated yet:{' '}
                  {undated.map((p) => (
                    <a key={p.title} href={`#${projectId(p.title)}`} className="link font-medium">
                      {p.title}
                    </a>
                  ))}
                </>
              )}
            </p>
          </details>
        </div>
      </div>
      <p className="mt-4">Select a row to read about it.</p>
    </>
  );
}
