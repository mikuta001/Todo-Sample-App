import { type Todo } from "@/types";
import Link from "next/link";
type TodoCardProps = {
  todo: Todo;
  index: number;
};

const TodoCard = ({ todo, index }: TodoCardProps) => {
  return (
    <Link key={todo.id} href={`/todos/${todo.id}`} >
      <article
        className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-sky-200 hover:shadow-md"
        key={`${todo.title}-${index}`}
      >
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div className="min-w-0">
            <div className="mb-3 flex items-center gap-3">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-sky-50 text-sm font-semibold text-sky-700">
                {index + 1}
              </span>
              <h2 className="text-lg font-semibold text-slate-950">
                {todo.title}
              </h2>
            </div>
            <p className="text-sm leading-6 text-slate-600">{todo.content}</p>
          </div>

          <span className="inline-flex w-fit shrink-0 items-center rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700 ring-1 ring-inset ring-emerald-200">
            {todo.status.name}
          </span>
        </div>
      </article>
    </Link>
  );
};

export default TodoCard;
