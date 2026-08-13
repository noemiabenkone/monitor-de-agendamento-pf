import { NextResponse } from "next/server";
import { prisma } from "@/app/lib/prisma";

export async function POST(request: Request) {
  const body = await request.json();

  const data = {
    nomeCompleto: body.nomeCompleto,
    protocolo: body.protocolo,
    dataNascimento: body.dataNascimento,
  };

  await prisma.agendamento.create({
    data: data
  });

  return NextResponse.json({
    message: "Dados recebidos com sucesso!",
  });
}

export async function GET() {
  const agendamentos = await prisma.agendamento.findMany({
    orderBy: { createdAt: "desc" },
  });

  return NextResponse.json(agendamentos);
}

export async function DELETE(request: Request) {
  try {
    const body = await request.json();
    const id = Number(body?.id);

    if (!id || Number.isNaN(id)) {
      return NextResponse.json(
        { message: "Id inválido" },
        { status: 400 }
      );
    }

    await prisma.agendamento.delete({ where: { id } });

    return NextResponse.json({
      message: "Agendamento excluído com sucesso!",
    });
  } catch (error) {
    return NextResponse.json(
      { message: "Erro ao excluir agendamento" },
      { status: 500 }
    );
  }
}
