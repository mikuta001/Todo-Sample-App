import { prisma } from "@/lib/prisma";

export async function POST(req: Request) {

  const { title, content, status_id } = await req.json();

  const createdTodo = await prisma.todos.create(
    {
      data: {
        title,
        content,
        status_id: BigInt(status_id),
      }
    },
  );

  return Response.json({
    ...createdTodo,
    id: createdTodo.id.toString(),
    status_id: createdTodo.status_id.toString(),
  }, {
    status: 201,
  });
}
