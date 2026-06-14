import { type Todo } from "@/types";
import TodoCard from "./TodoCard";

type TodoListProps = {
  sortedTodos: Todo[];
};

const TodoList = ({ sortedTodos }: TodoListProps) => {
  return (
    <div className="grid gap-4">
      {sortedTodos.map((todo, index) => (
        <TodoCard key={todo.id.toString()} todo={todo} index={index} />
      ))}
    </div>
  );
};

export default TodoList;
