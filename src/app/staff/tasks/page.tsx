import type { Metadata } from "next";
import { getTasks, getUnit } from "@/lib/data";
import { TaskList } from "./TaskList";

export const metadata: Metadata = { title: "Tasks" };

export default function StaffTasksPage() {
  const tasks = getTasks()
    .filter((t) => t.type === "cleaning" || t.type === "repair")
    .sort((a, b) => a.due.localeCompare(b.due))
    .map((t) => ({ ...t, unitName: getUnit(t.unitId)!.name }));
  return <TaskList tasks={tasks} />;
}
