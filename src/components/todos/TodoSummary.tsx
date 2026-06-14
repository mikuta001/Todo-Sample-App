import { type Todo } from "@/types";

type TodoSummaryProps = {
  todos: Todo[];
};

const TodoSummary = ({ todos }: TodoSummaryProps) => {
  const statusCalc = (status_id: string) => {
    return todos.filter((todo) => todo.status_id === status_id).length;
  };
  return (
    <div className="mt-6 grid gap-3 rounded-lg border border-slate-200 bg-white p-4 shadow-sm sm:grid-cols-4">
      <div>
        <p className="text-xs font-medium text-slate-500">全体</p>
        <p className="mt-1 text-2xl font-bold">{todos.length}</p>
      </div>
      <div>
        <p className="text-xs font-medium text-slate-500">未完了</p>
        <p className="mt-1 text-2xl font-bold">{statusCalc("3")}</p>
      </div>
      <div>
        <p className="text-xs font-medium text-slate-500">途中</p>
        <p className="mt-1 text-2xl font-bold">{statusCalc("2")}</p>
      </div>
      <div>
        <p className="text-xs font-medium text-slate-500">完了</p>
        <p className="mt-1 text-2xl font-bold">{statusCalc("1")}</p>
      </div>
    </div>
  );
};

export default TodoSummary;
