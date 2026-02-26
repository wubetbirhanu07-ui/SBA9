import type { FilterOptions } from "../../types";

interface Props {
  filters: FilterOptions;
  onChange: (filters: FilterOptions) => void;
}

const TaskFilter = ({ filters, onChange }: Props) => {
  return (
    <div className="flex gap-3 border p-4 rounded flex-wrap">
      <input
        className="border p-2"
        placeholder="Search..."
        value={filters.search}
        onChange={(e) =>
          onChange({ ...filters, search: e.target.value })
        }
      />

      <select
        className="border p-2"
        value={filters.status}
        onChange={(e) =>
          onChange({ ...filters, status: e.target.value as any })
        }
      >
        <option value="all">All Status</option>
        <option value="todo">Todo</option>
        <option value="in-progress">In Progress</option>
        <option value="completed">Completed</option>
      </select>

      <select
        className="border p-2"
        value={filters.priority}
        onChange={(e) =>
          onChange({ ...filters, priority: e.target.value as any })
        }
      >
        <option value="all">All Priority</option>
        <option value="low">Low</option>
        <option value="medium">Medium</option>
        <option value="high">High</option>
      </select>

      <select
        className="border p-2"
        value={filters.sortBy}
        onChange={(e) =>
          onChange({ ...filters, sortBy: e.target.value as any })
        }
      >
        <option value="date">Sort by Date</option>
        <option value="priority">Sort by Priority</option>
        <option value="title">Sort by Title</option>
      </select>
    </div>
  );
};

export default TaskFilter;