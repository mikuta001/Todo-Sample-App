"use client";

import { useRouter } from "next/navigation";
import WindowTitle from "../WindowTitle"
import Link from "next/link";


type todoDetailToolbarProps = {
  id: string;
}

const TodoDetailToolbar = ({id} : todoDetailToolbarProps) => {
  const router = useRouter();

  const deleteTodo = async () => {
  await fetch(`/api/todos/${id}`, {
    method: "DELETE"})

    router.push("/");
  }

  return (
    <div className="mb-8 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
        <WindowTitle enTitle="Detail Todo" jpTitle="タスクの詳細" />
        <div className="flex flex-col gap-3 sm:flex-row">
          <Link href={`/todos/${id}/edit`}
          className="inline-flex items-center justify-center rounded-lg border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-700 shadow-sm transition hover:border-sky-200 hover:bg-sky-50 hover:text-sky-700 focus:outline-none focus:ring-4 focus:ring-sky-100">編集</Link>
          <button
            className="inline-flex items-center justify-center rounded-lg bg-rose-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-rose-700 focus:outline-none focus:ring-4 focus:ring-rose-100"
            type="button"
            onClick={deleteTodo}
          >
            削除
          </button>
        </div>
      </div>
  )
}

export default TodoDetailToolbar