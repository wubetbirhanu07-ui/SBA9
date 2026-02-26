import type { Task, FilterOptions } from "../types";

export const filterTasks = (tasks: Task[], filters: FilterOptions) => {
  return tasks.filter((task) => {
    if (filters.status !== "all" && task.status !== filters.status) {
      return false;
    }

    if (filters.priority !== "all" && task.priority !== filters.priority) {
      return false;
    }

    if (
      filters.search &&
      !task.title.toLowerCase().includes(filters.search.toLowerCase())
    ) {
      return false;
    }

    return true;
  });
};

export const sortTasks = (tasks: Task[], sortBy: string) => {
  const sorted = [...tasks];

  switch (sortBy) {
    case "priority":
      return sorted.sort((a, b) => a.priority.localeCompare(b.priority));
    case "title":
      return sorted.sort((a, b) => a.title.localeCompare(b.title));
    case "date":
    default:
      return sorted.sort(
        (a, b) =>
          new Date(b.createdAt).getTime() -
          new Date(a.createdAt).getTime()
      );
  }
};