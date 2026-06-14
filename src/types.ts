export type Todo = {
  id: string;
  title: string;
  content: string;
  status_id: string;
  status: {
    name: string;
  };
  created_at: string;
  updated_at: string;
};

export type SortOrder = "asc" | "desc";
