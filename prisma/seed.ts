import { prisma } from "../src/lib/prisma";

async function main() {
  const status = await prisma.status.createMany({
    data: [
      {
        name: "完了",
      },
      {
        name: "途中",
      },
      {
        name: "未完了",
      },
    ],
  });
}

main()
  .then(async () => {
    console.log("Created status");
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });
