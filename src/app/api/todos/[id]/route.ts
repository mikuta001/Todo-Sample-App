import { prisma } from "@/lib/prisma";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;

  const todo = await prisma.todos.findUnique({
    where: {
      id: BigInt(id),
    },
    include: {
      status: {
        select: {
          name: true,
        },
      },
    },
  });

  if (!todo) {
    return Response.json({ message: "Todo not found" }, { status: 404 });
  }

  return Response.json(
    {
      ...todo,
      id: todo.id.toString(),
      status_id: todo.status_id.toString(),
    },
    {
      status: 200,
    },
  );
}

export async function DELETE(
  _request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;
  const existingTodo = await prisma.todos.findUnique({
    where: {
      id: BigInt(id),
    },
  });

  if (!existingTodo) {
    return Response.json({ message: "Todo not found" }, { status: 404 });
  }

  const deleteTodo = await prisma.todos.delete({
    where: {
      id: BigInt(id),
    },
  });

  return Response.json(
    { message: "todo is deleted" },
    {
      status: 200,
    },
  );
}

export async function PUT(
  request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;
  const { title, content, status_id } = await request.json();

  const existingTodo = await prisma.todos.findUnique({
    where: {
      id: BigInt(id),
    },
  });

  if (!existingTodo) {
    return Response.json({ message: "Todo not found" }, { status: 404 });
  }

  const updateTodo = await prisma.todos.update({
    where: {
      id: BigInt(id),
    },
    data: {
      title,
      content,
      status_id: BigInt(status_id),
    },
  });

  return Response.json(
    {
      ...updateTodo,
      id: updateTodo.id.toString(),
      status_id: updateTodo.status_id.toString(),
    },
    {
      status: 200,
    },
  );
}
