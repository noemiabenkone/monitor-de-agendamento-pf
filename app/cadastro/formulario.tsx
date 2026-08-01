"use client";

export default function Cadastro() {
  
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

        <form className="flex flex-col gap-5">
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
              placeholder="Digite seu nome completo"
              className="border border-gray-300 p-3 rounded-lg w-full outline-none focus:border-green-600"
            />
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
              placeholder="Digite o número do protocolo"
              className="border border-gray-300 p-3 rounded-lg w-full outline-none focus:border-green-600"
            />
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
              className="border border-gray-300 p-3 rounded-lg w-full outline-none focus:border-green-600"
            />
          </div>

          <button
            type="button"
            className="bg-green-700 hover:bg-green-800 text-white font-bold py-3 px-4 rounded-lg mt-2 w-full"
          >
            Salvar Agendamento
          </button>
        </form>
      </div>
    </main>
  );
}