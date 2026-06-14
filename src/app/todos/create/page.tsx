"use client";

import { useRouter } from "next/navigation";
import React, { useState } from "react";

const TodoCreatePage = () => {
  const [title, setTitle] = useState<string>("");
  const [content, setContent] = useState<string>("");

  const router = useRouter();

  const createTodoHandler = async (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    const res = await fetch(`/api/todos/create`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        title: title,
        content: content,
        status_id: 3, //ステータス：未完了
      }),
    });

    if (!res.ok) {
      throw new Error("Todo の作成に失敗しました");
    }
    router.push("/");
  };

  return (
    <>
      <div className="mb-8 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm font-medium text-sky-700">Create Todo</p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight">
            タスクを作成する
          </h1>
        </div>
      </div>

      <div className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
        <form className="grid gap-5" onSubmit={createTodoHandler}>
          <div>
            <label
              className="mb-2 block text-sm font-semibold text-slate-700"
              htmlFor="title"
            >
              Todoタイトル
            </label>
            <input
              className="w-full rounded-lg border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 shadow-sm outline-none transition placeholder:text-slate-400 focus:border-sky-500 focus:ring-4 focus:ring-sky-100"
              id="title"
              name="title"
              placeholder="例: 資料を作成する"
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
          </div>

          <div>
            <label
              className="mb-2 block text-sm font-semibold text-slate-700"
              htmlFor="content"
            >
              Todo詳細
            </label>
            <textarea
              className="min-h-36 w-full resize-y rounded-lg border border-slate-200 bg-white px-4 py-3 text-sm leading-6 text-slate-900 shadow-sm outline-none transition placeholder:text-slate-400 focus:border-sky-500 focus:ring-4 focus:ring-sky-100"
              id="content"
              name="content"
              placeholder="Todoの詳細やメモを入力"
              value={content}
              onChange={(e) => setContent(e.target.value)}
            />
          </div>

          <div className="flex justify-end">
            <button
              className="inline-flex items-center justify-center rounded-lg bg-sky-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-sky-700 focus:outline-none focus:ring-4 focus:ring-sky-100"
              type="submit"
            >
              作成する
            </button>
          </div>
        </form>
      </div>
    </>
  );
};

export default TodoCreatePage;
