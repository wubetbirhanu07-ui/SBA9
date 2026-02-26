import { useEffect, useState } from "react";
import type { Task, FilterOptions } from "../../types";
import { filterTasks, sortTasks } from "../../utils/taskUtils";
import TaskForm from "../TaskForm/TaskForm";
import TaskFilter from "../TaskFilter/TaskFilter";
import TaskList from "../TaskList/TaskList";

const defaultFilters: FilterOptions = {
  status: "all",
  priority: "all",
  search: "",
  sortBy: "date",
};

const Dashboard = () => {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [filters, setFilters] = useState<FilterOptions>(defaultFilters);
  const [theme, setTheme] = useState<"light" | "dark">("light");

  useEffect(() => {
    const stored = localStorage.getItem("tasks");
    if (stored) setTasks(JSON.parse(stored));
  }, []);

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  const addTask = (data: any) => {
    const newTask: Task = {
      id: crypto.randomUUID(),
      title: data.title,
      description: data.description,
      priority: data.priority,
      status: "todo",
      createdAt: new Date().toISOString(),
      dueDate: data.dueDate,
    };

    setTasks((prev) => [newTask, ...prev]);
  };

  const updateTask = (updated: Task) => {
    setTasks((prev) =>
      prev.map((task) => (task.id === updated.id ? updated : task))
    );
  };

  const deleteTask = (id: string) => {
    setTasks((prev) => prev.filter((task) => task.id !== id));
  };

  const visibleTasks = sortTasks(
    filterTasks(tasks, filters),
    filters.sortBy
  );

  const completed = tasks.filter((t) => t.status === "completed").length;

  return (
    <div className={theme === "dark" ? "dark bg-gray-900 text-white min-h-screen p-6" : "bg-white text-black min-h-screen p-6"}>
      <div className="max-w-4xl mx-auto space-y-6">
        <div className="flex justify-between items-center">
          <h1 className="text-2xl font-bold">Task Dashboard</h1>
          <button
            className="border px-3 py-1 rounded"
            onClick={() =>
              setTheme((prev) => (prev === "light" ? "dark" : "light"))
            }
          >
            Toggle Theme
          </button>
        </div>

        <div className="flex gap-6">
          <div>Total: {tasks.length}</div>
          <div>Completed: {completed}</div>
          <div>Pending: {tasks.length - completed}</div>
        </div>

        <TaskForm onSubmit={addTask} />
        <TaskFilter filters={filters} onChange={setFilters} />
        <TaskList
          tasks={visibleTasks}
          onUpdate={updateTask}
          onDelete={deleteTask}
        />
      </div>
    </div>
  );
};

export default Dashboard;