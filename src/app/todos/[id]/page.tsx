"use client";
import React, { useEffect, useState } from "react";
import { type Todo } from "@/types";
import TodoDetailCard from "@/components/todos/TodoDetailCard";
import TodoDetailToolbar from "@/components/todos/TodoDetailToolbar";

type TodoDetailPageProps = {
  params: Promise<{ id: string }>;
};

const TodoDetailPage = ({ params }: TodoDetailPageProps) => {
  const [detailTodo, setDetailTodo] = useState<Todo>();

  const getUser = async () => {
    const { id } = await params;
    const data = await fetch(`/api/todos/${id}`, {
      cache: "no-store",
    });

    if (!data) {
      throw new Error("Todoの情報がありません");
    }

    const todo = await data.json();
    return todo;
  };

  useEffect(() => {
    const fetchData = async () => {
      const data = await getUser();
      setDetailTodo(data);
    };
    fetchData();
  }, []);

  return (
    <>
      <TodoDetailToolbar id={detailTodo?.id as string}/>
      <TodoDetailCard detailTodo={detailTodo as Todo} />
    </>
  );
};

export default TodoDetailPage;
