import WindowTitle from "../WindowTitle";
import TodoFilterInput from "./TodoFilterInput";
import TodoSortSelect from "./TodoSortSelect";
import Link from "next/link";

type TodoToolbarProps = {
  searchText: string;
  sortOrder: string;
  onSearchTextChange: (value: string) => void;
  onSortOrderChange: (value: string) => void;
};

const TodoToolbar = ({
  searchText,
  sortOrder,
  onSearchTextChange,
  onSortOrderChange,
}: TodoToolbarProps) => {
  return (
    <div className="mb-8 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
      <WindowTitle enTitle="Todo List" jpTitle="今日のタスク" />
      <div className="grid w-full gap-3 sm:max-w-md sm:grid-cols-[1fr_auto_auto]">
        <TodoFilterInput searchText={searchText} onSearchTextChange={onSearchTextChange} />
        <TodoSortSelect
          sortOrder={sortOrder}
          onSortOrderChange={onSortOrderChange}
        />
        <Link
          href="/todos/create"
          className="inline-flex items-center justify-center rounded-lg bg-sky-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-sky-700 focus:outline-none focus:ring-4 focus:ring-sky-100"
        >
          新規作成
        </Link>
      </div>
      
    </div>
  );
};

export default TodoToolbar;
