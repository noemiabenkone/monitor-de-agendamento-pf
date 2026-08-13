"use client";

import { useState} from "react";
import { z } from "zod";
import Link from "next/link";

export default function Cadastro() {

  const cadastroSchema = z.object({
   nomeCompleto: z
    .string()
    .trim()
    .min(3, "Nome deve ter pelo menos 3 caracteres"),

   protocolo: z
    .string()
    .trim()
    .min(18, "Informe o protocolo"),

   dataNascimento: z
    .string()
    .trim()
    .min(1, "Informe a data de nascimento"),
    id: z.number().optional(),
 });

  type Agendamento = {
    id: number;
    nomeCompleto: string;
    protocolo: string;
    dataNascimento: string;
    createdAt?: string;
  };

  const [nomeCompleto, setNomeCompleto] = useState("");
  const [protocolo, setProtocolo] = useState("");
  const [dataNascimento, setDataNascimento] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [messageSuccess, setMessageSuccess] = useState("");
  const [agendamentos, setAgendamentos] = useState<Agendamento[]>([]);


  const handleSubmit = async () => {
  const resultado = cadastroSchema.safeParse({
    nomeCompleto,
    protocolo,
    dataNascimento,
  });

  if (!resultado.success) {
    setMessageSuccess("");

    const fieldErrors = resultado.error.flatten().fieldErrors;

    setErrors({
      nomeCompleto: fieldErrors.nomeCompleto?.[0] || "",
      protocolo: fieldErrors.protocolo?.[0] || "",
      dataNascimento: fieldErrors.dataNascimento?.[0] || "",
    });

    return;
  }

  setErrors({});

  const response = await fetch("/api/agendar", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      nomeCompleto,
      protocolo,
      dataNascimento,
    }),
  });

  if (!response.ok) {
    setMessageSuccess("");
    return;
  }

  setMessageSuccess("✅ Agendamento salvo com sucesso!");

  setNomeCompleto("");
  setProtocolo("");
  setDataNascimento("");
};
const excluirAgendamento = async (id: number) => {
  const response = await fetch("/api/agendar", {
    method: "DELETE",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ id }),
  });

  if (!response.ok) {
    return;
  }

  setAgendamentos((agendamentos) =>
    agendamentos.filter((agendamento) => agendamento.id !== id)
  );
};
 

  
  return (
    <main className="bg-green-50 min-h-screen text-green-950 flex flex-col items-center justify-center p-4">
      <div className="bg-white p-8 rounded-lg shadow-lg w-full max-w-xl border border-green-200">
        <div className="text-center mb-6">
          <div className="w-16 h-16 bg-green-700 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-8 w-8 text-white"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 002 2z"
              />
            </svg>
          </div>

          <h1 className="text-2xl font-bold mb-2 text-green-800">
            Monitor de Agendamento PF
          </h1>

          <p className="text-gray-600">
            Preencha os campos abaixo para registrar seu agendamento
          </p>
        </div>

        <form 
          className="flex flex-col gap-5"  
          onSubmit={(e) => {e.preventDefault();
          handleSubmit();
          }}
        >
          <div>
            <label
              htmlFor="nomeCompleto"
              className="block text-gray-700 text-sm font-bold mb-2"
            >
              Nome Completo
            </label>

            <input
              id="nomeCompleto"
              type="text"
              value={nomeCompleto}
              onChange={(e) => setNomeCompleto(e.target.value)}
              placeholder="Digite seu nome completo"
              className="border border-gray-300 p-3 rounded-lg w-full outline-none focus:border-green-600"
            />
            {errors.nomeCompleto && (
              <p className="text-red-500 text-sm mt-1">
                {errors.nomeCompleto}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="protocolo"
              className="block text-gray-700 text-sm font-bold mb-2"
            >
              Número do Protocolo
            </label>

            <input
              id="protocolo"
              type="text"
              value={protocolo}
              onChange={(e) => setProtocolo(e.target.value)}
              placeholder="Digite o número do protocolo"
              className="border border-gray-300 p-3 rounded-lg w-full outline-none focus:border-green-600"
            />
            {errors.protocolo && (
              <p className="text-red-500 text-sm mt-1">
                {errors.protocolo}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="dataNascimento"
              className="block text-gray-700 text-sm font-bold mb-2"
            >
              Data de Nascimento
            </label>

            <input
              id="dataNascimento"
              type="date"
              value={dataNascimento}
              onChange={(e) => setDataNascimento(e.target.value)}
              className="border border-gray-300 p-3 rounded-lg w-full outline-none focus:border-green-600"
            />
            {errors.dataNascimento && (
              <p className="text-red-500 text-sm mt-1">
                {errors.dataNascimento}
              </p>
            )}
          </div>

          <button
            type="submit"
            className="bg-green-700 hover:bg-green-800 text-white font-bold py-3 px-4 rounded-lg mt-2 w-full"
          >
            Salvar Agendamento
          </button>
          {messageSuccess && (
         <div className="bg-green-100 border border-green-300 text-green-800 text-center font-medium p-3 rounded-lg">
           {messageSuccess}
         </div>
         )}
        <Link
          href="/agendamentos"
          className="bg-gray-300 hover:bg-gray-400 text-black font-semibold py-3 px-4 rounded-lg mt-2 w-full text-center block"
        >
          Ver Agendamentos Cadastrados
        </Link>
        </form>
     
      </div>
    </main>
  );
}