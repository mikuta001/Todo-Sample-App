type TodoSortSelectProps = {
  sortOrder: string;
  onSortOrderChange: (value: string) => void;
};

const TodoSortSelect = ({sortOrder, onSortOrderChange} : TodoSortSelectProps) => {
  return (
            <label className="relative block">
          <span className="sr-only">タイトルの並び順</span>
          <select
            className="h-full w-full appearance-none rounded-lg border border-slate-200 bg-white py-3 pl-4 pr-10 text-sm font-medium text-slate-700 shadow-sm outline-none transition focus:border-sky-500 focus:ring-4 focus:ring-sky-100 sm:w-36"
            onChange={(event) => onSortOrderChange(event.target.value)}
            value={sortOrder}
          >
            <option value="asc">タイトル昇順</option>
            <option value="desc">タイトル降順</option>
          </select>
          <span className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-slate-400">
            <svg
              aria-hidden="true"
              className="h-4 w-4"
              fill="none"
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              <path d="m6 9 6 6 6-6" />
            </svg>
          </span>
        </label>
  )
}

export default TodoSortSelect