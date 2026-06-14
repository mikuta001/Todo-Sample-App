"use client";

import { useEffect, useMemo, useState } from "react";
import { type Todo, SortOrder } from "@/types";
import TodoToolbar from "@/components/todos/TodoToolbar";
import TodoList from "@/components/todos/TodoList";
import TodoSummary from "@/components/todos/TodoSummary";

const Page = () => {
  const [sortOrder, setSortOrder] = useState<SortOrder>("asc");
  const [todos, setTodos] = useState<Todo[]>([]);
  const [searchText, setSearchText] = useState<string>("");

  const onSearchTextChange = (value: string) => {
    setSearchText(value);
  };

  const onSortOrderChange = (value: string) => {
    setSortOrder(value as SortOrder);
  };

  const getAllTodos = async () => {
    const data = await fetch(`/api/todos`, {
      cache: "no-store",
    });
    const todos = await data.json();

    return todos;
  };

  useEffect(() => {
    const fetchData = async () => {
      const data = await getAllTodos();
      setTodos(data);
    };
    fetchData();
  }, []);

  const visibleTodos = useMemo(() => {
    return todos
      .filter((todo) => {
        if (!searchText) {
          return true;
        }
        const word = searchText.trim().toLowerCase();

        return (
          todo.title.includes(word) ||
          todo.content.includes(word) ||
          todo.status.name.includes(word)
        );
      })
      .sort((a, b) => {
        const result = a.title.localeCompare(b.title, "ja");
        return sortOrder === "asc" ? result : -result;
      });
  }, [todos, sortOrder, searchText]);

  return (
    <>
      <TodoToolbar
        sortOrder={sortOrder}
        searchText={searchText}
        onSearchTextChange={onSearchTextChange}
        onSortOrderChange={onSortOrderChange}
      />
      <TodoList sortedTodos={visibleTodos} />
      <TodoSummary todos={todos} />
    </>
  );
};

export default Page;
