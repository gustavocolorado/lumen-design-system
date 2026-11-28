import { Tag, type TagStatus } from "../atoms/Tag";
import "./TaskList.css";

export type Task = { id: string; title: string; detail: string; status: string; tone: TagStatus; href?: string };

/** Organism, new in Prism. Things waiting on the user, each with its status. Titles link to the task. */
export function TaskList({ tasks }: { tasks: Task[] }) {
  return (
    <ul className="task-list">
      {tasks.map((t) => (
        <li key={t.id} className="task-list__item">
          <div className="task-list__text">
            {t.href ? (
              <a href={t.href} className="task-list__title">
                {t.title}
              </a>
            ) : (
              <span className="task-list__title">{t.title}</span>
            )}
            <span className="task-list__detail">{t.detail}</span>
          </div>
          <Tag status={t.tone} variant="glass-light">{t.status}</Tag>
        </li>
      ))}
    </ul>
  );
}
