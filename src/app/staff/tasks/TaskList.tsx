"use client";

import { useTranslations } from "next-intl";
import { useState } from "react";
import { formatDate, formatTime } from "@/lib/format";
import type { Task } from "@/lib/types";

/** Cleaning tasks are made automatically on check-out; repairs come from problem reports. */
export function TaskList({ tasks }: { tasks: (Task & { unitName: string })[] }) {
  const t = useTranslations();
  const [status, setStatus] = useState<Record<string, Task["status"]>>(Object.fromEntries(tasks.map((x) => [x.id, x.status])));
  const [show, setShow] = useState<"open" | "done">("open");
  const visible = tasks.filter((x) => status[x.id] === show);

  return (
    <div className="stack-lg">
      <div>
        <h1>{t("staff.tasks")}</h1>
        <p className="muted">Cleaning and repairs for the four flats.</p>
      </div>
      <div className="pills" role="group" aria-label="Show">
        <button className="pill" aria-pressed={show === "open"} onClick={() => setShow("open")}>{t("status.open")} ({tasks.filter((x) => status[x.id] === "open").length})</button>
        <button className="pill" aria-pressed={show === "done"} onClick={() => setShow("done")}>{t("status.done")} ({tasks.filter((x) => status[x.id] === "done").length})</button>
      </div>
      <div className="stack">
        {visible.length === 0 && <div className="empty">Nothing here.</div>}
        {visible.map((task) => (
          <label key={task.id} className={`lm-card task-card${status[task.id] === "done" ? " is-done" : ""}`} style={{ gridTemplateColumns: "28px minmax(0,1fr)", alignItems: "start", cursor: "pointer" }}>
            <input
              type="checkbox"
              style={{ width: 24, height: 24, accentColor: "var(--primary)", marginTop: 2 }}
              checked={status[task.id] === "done"}
              onChange={(e) => setStatus({ ...status, [task.id]: e.target.checked ? "done" : "open" })}
            />
            <span className="stack" style={{ gap: 4 }}>
              <h3>{task.title}</h3>
              <span className="small muted">{task.unitName} · {task.type === "cleaning" ? "Cleaning" : "Repair"} · due {formatDate(task.due, false)}, {formatTime(task.due)}</span>
              <span className="small">{task.detail}</span>
            </span>
          </label>
        ))}
      </div>
    </div>
  );
}
