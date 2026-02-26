import type { Task } from "../../types";

interface Props {
  task: Task;
  onUpdate: (task: Task) => void;
  onDelete: (id: string) => void;
}

const TaskItem = ({ task, onUpdate, onDelete }: Props) => {
  return (
    <div className="border p-4 rounded flex justify-between items-center">
      <div>
        <h3 className="font-semibold">{task.title}</h3>
        <p className="text-sm">{task.description}</p>
        <p className="text-xs">Priority: {task.priority}</p>
      </div>

      <div className="flex gap-2">
        <select
          value={task.status}
          onChange={(e) =>
            onUpdate({ ...task, status: e.target.value as any })
          }
          className="border p-1"
        >
          <option value="todo">Todo</option>
          <option value="in-progress">In Progress</option>
          <option value="completed">Completed</option>
        </select>

        <button
          onClick={() => onDelete(task.id)}
          className="bg-red-500 text-white px-2 rounded"
        >
          Delete
        </button>
      </div>
    </div>
  );
};

export default TaskItem;