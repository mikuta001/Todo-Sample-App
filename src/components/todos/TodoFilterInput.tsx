type todoFilterInputProps = {
  searchText: string;
  onSearchTextChange: (value: string) => void;
};

const TodoFilterInput = ({
  searchText,
  onSearchTextChange,
}: todoFilterInputProps) => {
  return (
    <label className="relative block">
      <span className="pointer-events-none absolute inset-y-0 left-3 flex items-center text-slate-400">
        <svg
          aria-hidden="true"
          className="h-5 w-5"
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="2"
          viewBox="0 0 24 24"
        >
          <path d="m21 21-4.35-4.35" />
          <circle cx="11" cy="11" r="7" />
        </svg>
      </span>
      <span className="sr-only">Todoを絞り込む</span>
      <input
        type="text"
        className="w-full rounded-lg border border-slate-200 bg-white py-3 pl-10 pr-4 text-sm text-slate-900 shadow-sm outline-none transition placeholder:text-slate-400 focus:border-sky-500 focus:ring-4 focus:ring-sky-100"
        placeholder="Todoを絞り込み"
        value={searchText}
        onChange={(e) => onSearchTextChange(e.target.value)}
      />
    </label>
  );
};

export default TodoFilterInput;
