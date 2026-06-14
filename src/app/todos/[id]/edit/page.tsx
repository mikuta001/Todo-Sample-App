"use client";

import WindowTitle from "@/components/WindowTitle";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

type editPageProps = {
  params: Promise<{ id: string }>;
};

const EditPage = ({ params }: editPageProps) => {
  const [title, setTitle] = useState<string>("");
  const [content, setContent] = useState<string>("");
  const [statusName, setStatusName] = useState<string>();
  const [status, setStatus] = useState<string>();
  const [todoId, setTodoId] = useState<string>();

  const router = useRouter();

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
      setTitle(data.title);
      setContent(data.content);
      setStatusName(data.status.name);
      setStatus(data.status_id);
      setTodoId(data.id);
    };
    fetchData();
  }, []);

  const updateUser = async (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();

    const res = await fetch(`/api/todos/${todoId}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        title: title,
        content: content,
        status_id: status,
      }),
    });

    if (!res.ok) {
      throw new Error("Todo の更新に失敗しました");
    }
    router.push('/');
  };

  return (
    <>
      <div className="mb-8 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
        <WindowTitle enTitle="Edit Todo" jpTitle="タスクを編集する" />
        <span className="inline-flex w-fit items-center rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700 ring-1 ring-inset ring-emerald-200">
          {statusName}
        </span>
      </div>

      <div className="overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm">
        <div className="border-b border-slate-200 px-6 py-5 sm:px-8">
          <div className="flex items-center gap-3">
            <div>
              <p className="text-xs font-medium text-slate-500">{`Todo ID: ${todoId}`}</p>
              <h2 className="mt-1 text-xl font-bold text-slate-950">
                編集内容
              </h2>
            </div>
          </div>
        </div>

        <form className="grid gap-6 p-6 sm:p-8" onSubmit={updateUser}>
          <div>
            <label
              className="mb-2 block text-sm font-semibold text-slate-700"
              htmlFor="title"
            >
              Todoタイトル
            </label>
            <input
              className="w-full rounded-lg border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 shadow-sm outline-none transition placeholder:text-slate-400 focus:border-sky-500 focus:ring-4 focus:ring-sky-100"
              value={title}
              id="title"
              name="title"
              placeholder="例: 資料を作成する"
              type="text"
              onChange={(e) => setTitle(e.target.value)}
            />
          </div>

          <div>
            <label
              className="mb-2 block text-sm font-semibold text-slate-700"
              htmlFor="description"
            >
              Todo詳細
            </label>
            <textarea
              className="min-h-36 w-full resize-y rounded-lg border border-slate-200 bg-white px-4 py-3 text-sm leading-6 text-slate-900 shadow-sm outline-none transition placeholder:text-slate-400 focus:border-sky-500 focus:ring-4 focus:ring-sky-100"
              value={content}
              id="description"
              name="description"
              placeholder="Todoの詳細やメモを入力"
              onChange={(e) => setContent(e.target.value)}
            />
          </div>

          <div>
            <label
              className="mb-2 block text-sm font-semibold text-slate-700"
              htmlFor="status"
            >
              ステータス
            </label>
            <select
              className="w-full rounded-lg border border-slate-200 bg-white px-4 py-3 text-sm font-medium text-slate-700 shadow-sm outline-none transition focus:border-sky-500 focus:ring-4 focus:ring-sky-100"
              value={status}
              id="status"
              name="status"
              onChange={(e) => setStatus(e.target.value)}
            >
              <option value="3">未完了</option>
              <option value="2">途中</option>
              <option value="1">完了</option>
            </select>
          </div>

          <div className="flex flex-col-reverse gap-3 border-t border-slate-200 pt-6 sm:flex-row sm:justify-end">
            <button
              className="inline-flex items-center justify-center rounded-lg border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-700 shadow-sm transition hover:border-sky-200 hover:bg-sky-50 hover:text-sky-700 focus:outline-none focus:ring-4 focus:ring-sky-100"
              type="button"
            >
              キャンセル
            </button>
            <button
              className="inline-flex items-center justify-center rounded-lg bg-sky-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-sky-700 focus:outline-none focus:ring-4 focus:ring-sky-100"
              type="submit"
            >
              保存する
            </button>
          </div>
        </form>
      </div>
    </>
  );
};

export default EditPage;
