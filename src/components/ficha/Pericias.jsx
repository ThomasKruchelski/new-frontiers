// src/components/ficha/Pericias.js
"use client";

import { useState } from "react";
import { useFicha } from "@/contexts/FichaContext";

export default function Pericias() {
  const { modoEdicao, periciasFinais, pontosPericias, atualizarPericia } = useFicha();

  const [busca, setBusca] = useState("");
  const [ordenacao, setOrdenacao] = useState("alfabetica");

  if (!periciasFinais || periciasFinais.length === 0) {
    return <div className="text-fd-primary/50 italic p-6">Carregando perícias...</div>;
  }

  // Helper para saber se deve bloquear o input caso o saldo tenha acabado
  const deveBloquearCampo = (valorAtualCampo, restanteGlobal, novoValorDigitado) => {
    if (novoValorDigitado === "" || novoValorDigitado === undefined) return false;
    const atualNum = Number(valorAtualCampo) || 0;
    const novoNum = Number(novoValorDigitado) || 0;
    // Se está tentando aumentar o valor atual e já não há pontos restantes
    return novoNum > atualNum && restanteGlobal <= 0;
  };

  const periciasFiltradasEOrdenadas = [...periciasFinais]
    .filter((p) => p.nomeExibicao.toLowerCase().includes(busca.toLowerCase()))
    .sort((a, b) => {
      if (ordenacao === "alfabetica") {
        return a.nomeExibicao.localeCompare(b.nomeExibicao);
      } else {
        if (b.normal === a.normal) {
          return a.nomeExibicao.localeCompare(b.nomeExibicao);
        }
        return b.normal - a.normal;
      }
    });

  return (
    <section className="bg-fd-background/80 p-6 rounded-xl border border-fd-primary/20 shadow-sm backdrop-blur-sm">
      {/* CABEÇALHO COM CONTROLES */}
      <div className="flex flex-col mb-6 gap-4 border-b border-fd-primary/20 pb-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <h2 className="text-xl font-bold data-[active=true]:text-fd-primary">
            Perícias
          </h2>

          {/* PLACAR DE PONTOS RESTANTES (VISÍVEL NO MODO EDIÇÃO) */}
          {modoEdicao && pontosPericias && (
            <div className="flex flex-wrap gap-2 text-xs font-semibold">
              <span
                className={`px-2.5 py-1 rounded-md border ${
                  pontosPericias.educacao.restante < 0
                    ? "bg-red-500/15 text-red-500 border-red-500/30"
                    : pontosPericias.educacao.restante === 0
                    ? "bg-amber-500/15 text-amber-600 dark:text-amber-400 border-amber-500/30"
                    : "bg-green-500/15 text-green-600 dark:text-green-400 border-green-500/30"
                }`}
              >
                Edu: {pontosPericias.educacao.restante} / {pontosPericias.educacao.limite}
              </span>

              <span
                className={`px-2.5 py-1 rounded-md border ${
                  pontosPericias.inteligencia.restante < 0
                    ? "bg-red-500/15 text-red-500 border-red-500/30"
                    : pontosPericias.inteligencia.restante === 0
                    ? "bg-amber-500/15 text-amber-600 dark:text-amber-400 border-amber-500/30"
                    : "bg-green-500/15 text-green-600 dark:text-green-400 border-green-500/30"
                }`}
              >
                Int: {pontosPericias.inteligencia.restante} / {pontosPericias.inteligencia.limite}
              </span>

              <span
                className={`px-2.5 py-1 rounded-md border ${
                  pontosPericias.experiencia.restante < 0
                    ? "bg-red-500/15 text-red-500 border-red-500/30"
                    : pontosPericias.experiencia.restante === 0
                    ? "bg-amber-500/15 text-amber-600 dark:text-amber-400 border-amber-500/30"
                    : "bg-green-500/15 text-green-600 dark:text-green-400 border-green-500/30"
                }`}
              >
                Exp: {pontosPericias.experiencia.restante} / {pontosPericias.experiencia.limite}
              </span>
            </div>
          )}
        </div>

        <div className="flex flex-col sm:flex-row justify-between gap-4">
          {/* Campo de Busca */}
          <div className="relative">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5 absolute left-2.5 top-2 text-fd-primary/50"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>
            <input
              type="text"
              placeholder="Buscar perícia..."
              className="pl-9 pr-3 py-1.5 bg-transparent border border-fd-primary/30 text-fd-primary rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 w-full transition-all"
              value={busca}
              onChange={(e) => setBusca(e.target.value)}
            />
          </div>

          {/* Botão de Ordenação */}
          <button
            type="button"
            onClick={() =>
              setOrdenacao((prev) => (prev === "alfabetica" ? "pontos" : "alfabetica"))
            }
            className="flex items-center justify-center gap-2 px-3 py-1.5 bg-fd-primary/5 border border-fd-primary/20 hover:bg-fd-primary/10 text-fd-primary rounded-md transition-colors text-sm font-medium whitespace-nowrap"
          >
            {ordenacao === "alfabetica" ? (
              <>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-4 w-4"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M3 4h13M3 8h9m-9 4h6m4 0l4-4m0 0l4 4m-4-4v12"
                  />
                </svg>
                Ordem A-Z
              </>
            ) : (
              <>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-4 w-4"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M3 4h13M3 8h9m-9 4h9m5-4v12m0 0l-4-4m4 4l4-4"
                  />
                </svg>
                Maior Base
              </>
            )}
          </button>
        </div>
      </div>

      {/* LISTA DE PERÍCIAS */}
      {periciasFiltradasEOrdenadas.length === 0 ? (
        <p className="text-center text-fd-primary/50 py-4 italic">
          Nenhuma perícia encontrada com "{busca}".
        </p>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
          {console.log('>>>>>>>>>>>>>>>>>periciasFiltradasEOrdenadas')}
          {console.log(periciasFiltradasEOrdenadas)}
          {periciasFiltradasEOrdenadas.map((p) => {
            const eduSemSaldo = pontosPericias.educacao.restante <= 0;
            const intSemSaldo = pontosPericias.inteligencia.restante <= 0;
            const expSemSaldo = pontosPericias.experiencia.restante <= 0;

            return (
              <div
                key={p.chaveUnica + p.tipo}
                className="flex flex-col justify-between items-start p-2 bg-fd-background/50 rounded-lg border border-fd-primary/10 gap-2"
              >
                <div className="flex flex-col w-full">
                  <span className="font-semibold text-fd-primary capitalize">
                    {p.nomeExibicao}{" "}
                    {p.tipo && (
                      <span className="text-sm text-fd-primary/60">({p.tipo})</span>
                    )}
                  </span>
                  {!modoEdicao && (
                    <div className="flex gap-2">
                      <span className="text-[10px] text-fd-primary/50">
                        Base: {p.valorBase}
                      </span>
                      {p.vantagem > 0 && (
                        <span className="text-[10px] text-fd-primary/50">
                          vantagem: {p.vantagem}
                        </span>
                      )}
                    </div>
                  )}
                </div>

                {modoEdicao ? (
                  <div className="flex gap-2 w-full sm:w-auto overflow-x-auto pb-1 sm:pb-0 flex-wrap justify-around">
                    {/* INTELIGÊNCIA */}
                    <label className="flex flex-col text-[10px] text-fd-primary/60 w-4/10 wrap">
                      Int ({pontosPericias.inteligencia.restante} disp.)
                      <input
                        type="number"
                        min="0"
                        max={(Number(p.pontosInt) || 0) + Math.max(0, pontosPericias.inteligencia.restante)}
                        className={`bg-transparent border rounded px-1 py-1 focus:outline-none focus:ring-1 focus:ring-blue-500 ${
                          intSemSaldo
                            ? "border-amber-500/40 opacity-75"
                            : "border-fd-primary/30 text-fd-primary"
                        }`}
                        value={p.pontosInt ?? ""}
                        onChange={(e) => {
                          if (deveBloquearCampo(p.pontosInt, pontosPericias.inteligencia.restante, e.target.value)) {
                            toast.warning("Você já distribuiu todos os pontos de Inteligência!");
                            return;
                          }
                          atualizarPericia(p.originalIndex, "pontosInt", e.target.value);
                        }}
                      />
                    </label>

                    {/* EDUCAÇÃO */}
                    <label className="flex flex-col text-[10px] text-fd-primary/60 w-4/10 wrap">
                      Edu ({pontosPericias.educacao.restante} disp.)
                      <input
                        type="number"
                        min="0"
                        max={(Number(p.pontosEdu) || 0) + Math.max(0, pontosPericias.educacao.restante)}
                        className={`bg-transparent border rounded px-1 py-1 focus:outline-none focus:ring-1 focus:ring-blue-500 ${
                          eduSemSaldo
                            ? "border-amber-500/40 opacity-75"
                            : "border-fd-primary/30 text-fd-primary"
                        }`}
                        value={p.pontosEdu ?? ""}
                        onChange={(e) => {
                          if (deveBloquearCampo(p.pontosEdu, pontosPericias.educacao.restante, e.target.value)) {
                            toast.warning("Você já distribuiu todos os pontos de Educação!");
                            return;
                          }
                          atualizarPericia(p.originalIndex, "pontosEdu", e.target.value);
                        }}
                      />
                    </label>

                    {/* EXPERIÊNCIA */}
                    <label className="flex flex-col text-[10px] text-fd-primary/60 w-4/10 wrap">
                      Exp ({pontosPericias.experiencia.restante} disp.)
                      <input
                        type="number"
                        min="0"
                        max={(Number(p.pontosExp) || 0) + Math.max(0, pontosPericias.experiencia.restante)}
                        className={`bg-transparent border rounded px-1 py-1 focus:outline-none focus:ring-1 focus:ring-blue-500 ${
                          expSemSaldo
                            ? "border-amber-500/40 opacity-75"
                            : "border-fd-primary/30 text-fd-primary"
                        }`}
                        value={p.pontosExp ?? ""}
                        onChange={(e) => {
                          if (deveBloquearCampo(p.pontosExp, pontosPericias.experiencia.restante, e.target.value)) {
                            toast.warning("Você já distribuiu todos os pontos de Experiência!");
                            return;
                          }
                          atualizarPericia(p.originalIndex, "pontosExp", e.target.value);
                        }}
                      />
                    </label>

                    {/* VANTAGEM */}
                    <label className="flex flex-col text-[10px] text-fd-primary/60 w-4/10 wrap">
                      Vantagem
                      <input
                        type="number"
                        className="bg-transparent border border-fd-primary/30 text-fd-primary rounded px-1 py-1 focus:outline-none focus:ring-1 focus:ring-blue-500"
                        value={p.vantagem ?? ""}
                        onChange={(e) =>
                          atualizarPericia(p.originalIndex, "vantagem", e.target.value)
                        }
                      />
                    </label>
                  </div>
                ) : (
                  <div className="flex w-full sm:w-auto justify-end">
                    <div className="flex flex-col items-center bg-red-500/10 border border-red-500/30 px-1 py-1 rounded-md min-w-[50px] max-w-[60px]">
                      <span className="text-[10px] uppercase font-bold text-red-500/80">
                        Ext
                      </span>
                      <span className="font-bold text-red-600 dark:text-red-400">
                        {p.extremo}
                      </span>
                    </div>
                    <div className="flex flex-col items-center bg-yellow-300/10 border border-yellow-500/30 px-1 py-1 rounded-md min-w-[50px] max-w-[60px]">
                      <span className="text-[10px] uppercase font-bold text-yellow-500/80">
                        Dif
                      </span>
                      <span className="font-bold text-yellow-600 dark:text-yellow-200/90">
                        {p.dificil}
                      </span>
                    </div>
                    <div className="flex flex-col items-center bg-fd-primary/5 border border-fd-primary/20 px-1 py-1 rounded-md min-w-[50px] max-w-[60px]">
                      <span className="text-[10px] uppercase font-bold text-fd-primary/60">
                        Nor
                      </span>
                      <span className="font-bold text-fd-primary">{p.normal}</span>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}