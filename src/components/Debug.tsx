import { useEffect, useRef } from 'react';
import styled from 'styled-components';
import { getMapaMemoria } from '../services/Memoria';
import { isJogando } from '../services/Inputs';
import arrow from '../assets/arrow.png'

export const OPDiv = styled.div`
  position: fixed;
  z-index: 10;
  width: min(640px, calc(100vw - 32px));
  max-height: min(82vh, 720px);
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  display: flex;
  flex-direction: column;
  overflow: hidden;
  color: #1e2f45;
  background: #63bda4;
  border: 4px solid #f20553;
  box-shadow: 0 12px 36px rgba(0, 0, 0, 0.3);
`;
const ArrowButton = styled.input<{ $rotate: string }>`
  width: 25px;
  height: 25px;
  transform: rotate(${props => props.$rotate}deg);
  &:hover{
    filter: brightness(70%);
  }
  &:active{
    filter:hue-rotate(215deg);
  }
`
export const Grupo = styled.div`
  padding: 12px 20px;
`;
const Titulo = styled(Grupo)`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  color: white;
  background: #f20553;

  h2 { margin: 0; }
`;
const FecharButton = styled.button`
  padding: 8px 14px;
  color: white;
  background: #c00442;
  border: 0;
  font: inherit;
  cursor: pointer;

  &:hover { background: #a70339; }
  &:focus-visible { outline: 2px solid white; outline-offset: 2px; }
`;
const Registradores = styled(Grupo)`
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 8px;

  @media (max-width: 480px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
`;
const Atalhos = styled(Grupo)`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 8px 18px;
  padding-top: 0;

  h3 {
    grid-column: 1 / -1;
    margin: 0;
  }

  div {
    display: grid;
    grid-template-columns: 34px minmax(0, 1fr);
    align-items: center;
    gap: 8px;
    padding: 6px 10px;
    background: rgba(255, 255, 255, 0.22);
    border-radius: 4px;
  }

  kbd {
    padding: 2px 6px;
    color: white;
    background: #c00442;
    border-radius: 3px;
    font: inherit;
    font-weight: bold;
    text-align: center;
  }

  @media (max-width: 480px) {
    grid-template-columns: 1fr;
    h3 { grid-column: auto; }
  }
`;
const Instrucoes = styled.div`
  max-height: 260px;
  min-height: 120px;
  padding: 12px;
  margin: 0 20px 12px;
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  align-content: start;
  gap: 4px 12px;
  overflow: auto;
  background: rgba(255, 255, 255, 0.35);

  @media (max-width: 480px) {
    grid-template-columns: 1fr;
  }
`;
const StatusBar = styled(Grupo)`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  background: rgba(255, 255, 255, 0.22);
`;
const Informacao = styled.span`
  display: block;
  padding: 6px 8px;
  background: rgba(255, 255, 255, 0.22);
  border-radius: 4px;
`;
const Instrucao = styled.span<{ $active?: boolean }>`
  padding: 2px 6px;
  background: ${props => props.$active ? '#f20553' : 'transparent'};
  color: ${props => props.$active ? '#fff' : '#1e2f45'};
`;

const showReg = (e : number, reg : number) => { // transfomei em uma função pra deixar style
  return(
    <Informacao key={e}>
      {'V' + e.toString(16) + ':' + reg.toString(16).padStart(2, '0').toUpperCase()}
    </Informacao>
  );
}

const showInst = (reg: number[], x: number) => reg[x].toString(16).padStart(2, '0').toUpperCase(); // assim fica + legivel

type DebugProps = {
  registradores: number[];
  indice: number;
  timers: number[];
  instrucao: number;
  ips: number;
  onClose: () => void;
}

function Debug({registradores, indice, timers, instrucao, ips, onClose}: DebugProps ) {
  
  const mapa = getMapaMemoria(); //vc tinha declarado como variável, burrao
  const arrayRegistradores = Object.values(registradores);
  const tamanhoMapaDebug = 60;
  const listaRef = useRef<HTMLDivElement>(null);

  // Rola apenas a lista (não a página) para centralizar a instrução selecionada
  useEffect(() => {
    const lista = listaRef.current;
    const ativa = lista?.querySelector<HTMLElement>('[data-ativa="true"]');
    if (!lista || !ativa) return;
    const l = lista.getBoundingClientRect();
    const a = ativa.getBoundingClientRect();
    lista.scrollTop += (a.top - l.top) - (l.height - a.height) / 2;
  }, [instrucao]);

  return (
    <OPDiv>
      <Titulo>
        <h2>Debug</h2>
        <FecharButton type="button" onClick={onClose}>Fechar (Esc)</FecharButton>
      </Titulo>
      <Registradores aria-label="Registradores">
        { 
          arrayRegistradores.map((reg: number, i: number) => 
            (i !== undefined) ? showReg(i, reg) : (<></>)
          )
        }
      </Registradores>
      <Atalhos aria-label="Atalhos de debug">
        <h3>Atalhos para debug</h3>
        <div><kbd>P</kbd><span>Pausar ou retomar a execução</span></div>
        <div><kbd>→</kbd><span>Avançar uma instrução</span></div>
      </Atalhos>
      <Instrucoes ref={listaRef}>
        { 
          instrucao - tamanhoMapaDebug > 0 && (
            <Instrucao>
              ...{instrucao - tamanhoMapaDebug}...
            </Instrucao>
          )
        }
        { 
          // Soh renderiza o range de memoria ao redor da instrução atual
          mapa.slice(Math.max(0, instrucao - tamanhoMapaDebug), Math.min(mapa.length, instrucao + tamanhoMapaDebug))
            .map((reg: Array<number>, i: number) => {
              const index = Math.max(0, instrucao - tamanhoMapaDebug) + i;
              return(
                <Instrucao key={index} $active={instrucao===index} data-ativa={instrucao===index}>
                {
                  (index !== undefined) ?
                    <Informacao>{"0x" + index.toString(16) + ':' + showInst(reg, 0)  + showInst(reg, 1)}</Informacao>
                  :
                    <></>
                }
                </Instrucao>
              );
            })
        }
        { 
          instrucao + tamanhoMapaDebug < mapa.length && (
            <Instrucao>
              ...{mapa.length - (instrucao + tamanhoMapaDebug)}...
            </Instrucao>
          )
        }
      </Instrucoes>
      <StatusBar>
        <Informacao>{'I:' + indice.toString(16).padStart(3, '0').toUpperCase()}</Informacao>
        <Informacao>{'DT:' + timers[0].toString(16).padStart(2, '0').toUpperCase()}</Informacao>
        <Informacao>{'ST:' + timers[1].toString(16).padStart(2, '0').toUpperCase()}</Informacao>
        <Informacao>{ips} IPS</Informacao> 
        {
          (!isJogando) ? 
            <>
              <Informacao><ArrowButton type='image' src={arrow} $rotate='0'></ArrowButton></Informacao>
              <Informacao><ArrowButton type='image' src={arrow} $rotate='180'></ArrowButton></Informacao> 
            </>
          : <></>
        } 
      </StatusBar>
    </OPDiv>
  )
}

export default Debug;
