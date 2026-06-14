import { prisma } from "@/lib/prisma";

export async function GET() {
  const data = await prisma.todos.findMany({
    include: {
      status: {
        select: {
          name: true,
        }
      }
    }
  });

  console.log("todos:", data);

  const todos = data.map((todo) => {
    return {
      ...todo,
      id: todo.id.toString(),
      status_id: todo.status_id.toString(),
    };
  });

  return Response.json(todos, {
    status: 200,
  });
}
