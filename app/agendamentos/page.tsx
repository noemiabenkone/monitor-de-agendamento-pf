"use client";

import { useEffect, useState } from "react";

export default function AgendamentosCadastrados() {
    const [agendamentos, setAgendamentos] = useState([]);
    useEffect(() => {
        async function carregarAgendamentos() {
            const response = await fetch("/api/agendar");
            const data = await response.json();
            setAgendamentos(data);
        }
        carregarAgendamentos();
    }, []);
    return (
           <div className="mt-8">
  <h2 className="text-xl font-bold mb-4">
    Agendamentos
  </h2>

  {agendamentos.map((agendamento: any) => (
    <div
      key={agendamento.id}
      className="border p-4 rounded-lg mb-2 bg-white"
    >
      <p>
        <strong>Nome:</strong> {agendamento.nomeCompleto}
      </p>

      <p>
        <strong>Protocolo:</strong> {agendamento.protocolo}
      </p>

      <p>
        <strong>Data:</strong> {agendamento.dataNascimento}
      </p>
    </div>
  ))}
        </div>
    )
}