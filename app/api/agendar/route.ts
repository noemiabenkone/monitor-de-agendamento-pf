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
  const agendamentos = await prisma.agendamento.findMany();
  
  return NextResponse.json(agendamentos);
}
