import { NextResponse } from "next/server";
import { prisma } from "@/app/lib/prisma";

export async function DELETE(request: Request) {
  const { id } = await request.json();

  await prisma.agendamento.delete({
    where: {
      id: Number(id),
    },
  });

  return NextResponse.json({
    message: "Agendamento excluído com sucesso!",
  });
}