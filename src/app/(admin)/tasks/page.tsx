import type { Metadata } from "next";
import TasksSection from "@/components/dashboard/TasksSection";

export const metadata: Metadata = {
  title: "Tasks | Billy Dashboard",
  description: "Aufgaben & Todos",
};

export default function TasksPage() {
  return (
    <div className="grid grid-cols-12 gap-4 md:gap-6">
      <div className="col-span-12">
        <TasksSection />
      </div>
    </div>
  );
}
