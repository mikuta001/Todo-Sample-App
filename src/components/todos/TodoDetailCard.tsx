import { type Todo } from "@/types"

type todoDetailCardProps = {
  detailTodo: Todo;
}

const TodoDetailCard = ({detailTodo} : todoDetailCardProps) => {
  return (
    <article className="overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm">
        <div className="border-b border-slate-200 bg-white px-6 py-5 sm:px-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
            <div className="min-w-0">
              <div className="mb-3 flex items-center gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-sky-50 text-sm font-semibold text-sky-700">
                  01
                </span>
                <h2 className="text-2xl font-bold tracking-tight text-slate-950">
                  {detailTodo?.title}
                </h2>
              </div>
              <span className="inline-flex w-fit shrink-0 items-center rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700 ring-1 ring-inset ring-emerald-200">
                {detailTodo?.status.name}
              </span>
            </div>

            <p className="rounded-lg bg-slate-50 px-3 py-2 text-xs font-medium text-slate-500">
              {`更新日: ${detailTodo?.updated_at}`}
            </p>
          </div>
        </div>

        <div className="grid gap-6 p-6 sm:p-8">
          <section>
            <h3 className="text-sm font-semibold text-slate-500">Todo詳細</h3>
            <p className="mt-3 text-sm leading-7 text-slate-700">
              {detailTodo?.content}
            </p>
          </section>
        </div>
      </article>
  )
}

export default TodoDetailCard