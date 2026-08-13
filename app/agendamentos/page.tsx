"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

type Agendamento = {
  id: number;
  nomeCompleto: string;
  protocolo: string;
  dataNascimento: string;
  createdAt?: string;
};

export default function AgendamentosCadastrados() {
  const [agendamentos, setAgendamentos] = useState<Agendamento[]>([]);
  const [mensagem, setMensagem] = useState("");
  const [carregando, setCarregando] = useState(true);
  const [excluindoId, setExcluindoId] = useState<number | null>(null);

  useEffect(() => {
    carregarAgendamentos();
  }, []);

  async function carregarAgendamentos() {
    try {
      setCarregando(true);
      const response = await fetch("/api/agendar");
      if (!response.ok) return;
      const data = await response.json();
      setAgendamentos(data);
    } finally {
      setCarregando(false);
    }
  }

  const excluirAgendamento = async (id: number) => {
    try {
      setExcluindoId(id);
      setMensagem("");

      const response = await fetch("/api/agendar", {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ id }),
      });

      if (!response.ok) {
        setMensagem("Erro ao excluir agendamento.");
        return;
      }

      setAgendamentos((agendamentos) =>
        agendamentos.filter((agendamento) => agendamento.id !== id)
      );
      setMensagem("Agendamento excluído com sucesso!");
    } finally {
      setExcluindoId(null);
    }
  };

  function formatarData(data: string) {
    if (!data) return "-";
    try {
      return new Date(data).toLocaleDateString("pt-BR");
    } catch {
      return data;
    }
  }

  return (
    <main className="bg-green-50 min-h-screen text-green-950 flex flex-col items-center p-4 py-10">
      <div className="bg-white p-6 md:p-8 rounded-lg shadow-lg w-full max-w-3xl border border-green-200">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
          <div>
            <h1 className="text-2xl font-bold text-green-800">
              Agendamentos Cadastrados
            </h1>
            <p className="text-gray-600 text-sm mt-1">
              Lista de agendamentos salvos no sistema
            </p>
          </div>

          <Link
            href="/"
            className="bg-green-700 hover:bg-green-800 text-white font-semibold py-2.5 px-4 rounded-lg w-full sm:w-auto text-center transition"
          >
            Voltar
          </Link>
        </div>

        {mensagem && (
          <div className="bg-green-100 border border-green-300 text-green-800 text-center font-medium p-3 rounded-lg mb-5">
            {mensagem}
          </div>
        )}

        {carregando && (
          <p className="text-gray-600 text-center py-4">Carregando...</p>
        )}

        {!carregando && agendamentos.length === 0 && (
          <div className="bg-gray-50 border border-gray-200 text-gray-600 text-center p-6 rounded-lg">
            Nenhum agendamento cadastrado ainda.
          </div>
        )}

        {!carregando && agendamentos.length > 0 && (
          <ul className="flex flex-col gap-4">
            {agendamentos.map((agendamento) => (
              <li
                key={agendamento.id}
                className="border border-green-100 p-5 rounded-lg bg-white shadow-sm hover:shadow-md transition"
              >
                <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                  <div className="space-y-2 flex-1">
                    <div className="flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-green-600" />
                      <h2 className="font-bold text-green-900 text-lg break-words">
                        {agendamento.nomeCompleto}
                      </h2>
                    </div>

                    <p className="text-gray-700 text-sm">
                      <strong className="text-gray-800">Protocolo:</strong>{" "}
                      <span className="font-mono">{agendamento.protocolo}</span>
                    </p>

                    <p className="text-gray-700 text-sm">
                      <strong className="text-gray-800">
                        Data de Nascimento:
                      </strong>{" "}
                      {formatarData(agendamento.dataNascimento)}
                    </p>

                    {agendamento.createdAt && (
                      <p className="text-gray-500 text-xs">
                        Cadastrado em{" "}
                        {new Date(agendamento.createdAt).toLocaleString(
                          "pt-BR"
                        )}
                      </p>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={() => excluirAgendamento(agendamento.id)}
                    disabled={excluindoId === agendamento.id}
                    className="bg-red-600 hover:bg-red-700 disabled:bg-red-300 disabled:cursor-not-allowed text-white font-semibold py-2 px-4 rounded-lg inline-flex items-center justify-center gap-2 self-start transition"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-4 w-4"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={2}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6M1 7h22M8 7V4a1 1 0 011-1h6a1 1 0 011 1v3"
                      />
                    </svg>
                    {excluindoId === agendamento.id
                      ? "Excluindo..."
                      : "Excluir"}
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </main>
  );
}
