import { execSync } from "node:child_process";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  const count = await prisma.book.count();
  if (count > 0) {
    console.log(
      `Database sudah terisi (${count} buku), melewati proses seeding otomatis.`
    );
    return;
  }
  console.log("Database masih kosong, menjalankan seeding awal Charvlibrary...");
  execSync("npx tsx scripts/seed.ts", { stdio: "inherit" });
}

main()
  .catch((err) => {
    console.error("Gagal menjalankan seed-if-empty:", err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
