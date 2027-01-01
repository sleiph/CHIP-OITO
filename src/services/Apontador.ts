/**
 * Cicla entre as instruções, pedindo a próxima até que o programa termine
 */
import Disassembler from "./Disassembler";
import { isJogando, isProximoInput, setProximoInput } from "./Inputs";
import { getPos } from "./Memoria";

import type { Dispatch, SetStateAction } from 'react';

export interface IApontador {
  atual: number,
  // delay entre instruções em milisegundos
  velocidade: number,
  intervalo: ReturnType<typeof setInterval> | null
}

const apontador: IApontador = {
  atual: 0x200,
  velocidade: 0,
  intervalo: null
}

// total de instruções executadas desde o início (usado pra calcular o IPS)
let instrucoesExecutadas = 0;
export const getInstrucoesExecutadas = () => instrucoesExecutadas;

const pararIntervalo = function () {
  if (apontador.intervalo !== null) {
    clearInterval(apontador.intervalo);
    apontador.intervalo = null;
  }
}

/**
   * Começa a executar as instruções gravadas na memória
   */
export const IniciarApontador = function (setInstrucao: Dispatch<SetStateAction<number>>) {
  apontador.atual = 0x200;
  pararIntervalo();
  apontador.intervalo = setInterval(
    () => aponta(setInstrucao), apontador.velocidade
  );
}

export const ReiniciarApontador = function (): void {
  apontador.atual = 0x200;
  pararIntervalo();
}

let instructionUpdateTimeout: number | null = null;
let lastInstructionValue = 0;

function batchedInstructionUpdate(setInstrucao: Dispatch<SetStateAction<number>>, value: number) {
  lastInstructionValue = value;

  // reagendar a cada instrução adiaria a atualização pra sempre
  if (instructionUpdateTimeout !== null)
    return;

  instructionUpdateTimeout = setTimeout(() => {
    setInstrucao(lastInstructionValue);
    instructionUpdateTimeout = null;
  }, 0);
}

function aponta(setInstrucao: Dispatch<SetStateAction<number>>) {
  if (isJogando() || isProximoInput()) {
    const indice = apontador.atual
    const byteAtual = getPos(indice);
    const byteSeguinte = getPos(indice+1);
    
    apontador.atual = Disassembler(indice, byteAtual, byteSeguinte);
    setProximoInput(false);
    instrucoesExecutadas++;

    batchedInstructionUpdate(setInstrucao, apontador.atual);
  }
}
