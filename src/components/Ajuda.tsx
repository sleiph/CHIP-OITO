import { useEffect, useRef } from 'react';
import styled from 'styled-components';

const Backdrop = styled.div`
    position: fixed;
    inset: 0;
    z-index: 10;
    display: grid;
    place-items: center;
    padding: 20px;
    background: rgba(30, 47, 69, 0.58);
`;

export const Fundo = styled.div`
    position: absolute;
    inset: 0;
    background: #63bda4;
    z-index: -1;
    pointer-events: none;
`;

const Dialog = styled.section`
    width: min(640px, 100%);
    max-height: min(82vh, 720px);
    display: flex;
    flex-direction: column;
    overflow: hidden;
    color: #1e2f45;
    background: #63bda4;
    border: 4px solid #f20553;
    box-shadow: 0 12px 36px rgba(0, 0, 0, 0.3);

    &:focus {
        outline: 3px solid #fff;
        outline-offset: 4px;
    }
`;

const Header = styled.header`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 16px;
    padding: 12px 20px;
    color: white;
    background: #f20553;

    h2 { margin: 0; }
`;

const CloseButton = styled.button`
    padding: 8px 14px;
    color: white;
    background: #c00442;
    border: 0;
    font: inherit;
    cursor: pointer;

    &:hover { background: #a70339; }
    &:focus-visible { outline: 2px solid white; outline-offset: 2px; }
`;

const Content = styled.div`
    padding: 8px 24px 20px;
    overflow-y: auto;
    overscroll-behavior: contain;

    h3 { margin: 16px 0 4px; }
    p { margin: 6px 0; line-height: 1.5; }
    kbd {
        display: inline-block;
        padding: 1px 6px;
        color: #fff;
        background: #c00442;
        border-radius: 3px;
        font: inherit;
        font-weight: bold;
    }
`;

const ShortcutList = styled.ul`
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 10px;
    margin: 8px 0 16px;
    padding: 0;
    list-style: none;

    li {
        display: grid;
        grid-template-columns: 30px minmax(0, 1fr);
        align-items: center;
        gap: 8px;
        padding: 6px 10px;
        background: rgba(255, 255, 255, 0.22);
        border-radius: 4px;
    }

    @media (max-width: 520px) {
        grid-template-columns: 1fr;
    }
`;

const Subtitulo = styled.h4`
    margin-bottom: 4px;
`

type AjudaProps = {
    onClose: () => void;
}

function Ajuda({ onClose }: AjudaProps) {
    const dialogRef = useRef<HTMLElement>(null);
    const closeButtonRef = useRef<HTMLButtonElement>(null);

    useEffect(() => {
        closeButtonRef.current?.focus();
    }, []);

    function keepFocusInDialog(event: React.KeyboardEvent<HTMLElement>) {
        if (event.key !== 'Tab') return;

        const focusable = dialogRef.current?.querySelectorAll<HTMLElement>('button, [tabindex="0"]');
        if (!focusable?.length) return;

        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) {
            event.preventDefault();
            last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
            event.preventDefault();
            first.focus();
        }
    }

    return (
        <Backdrop>
            <Dialog
                ref={dialogRef}
                role="dialog"
                aria-modal="true"
                aria-labelledby="help-title"
                tabIndex={-1}
                onKeyDown={keepFocusInDialog}
            >
                <Header>
                    <h2 id="help-title">Ajuda do CHIP-OITO</h2>
                    <CloseButton ref={closeButtonRef} type="button" onClick={onClose}>
                        Fechar (Esc)
                    </CloseButton>
                </Header>
                <Content tabIndex={0} aria-label="Orientações da aplicação">
                    
                    <p>Emulador de CHIP-8 feito em React.js por Ricardo e Tiago.</p>
                    <h3>Carregar um jogo</h3>
                    <p>Para usar o emulador, selecione um arquivo de jogo compatível (.ch8) pelo botão <strong>Open ROM</strong> no canto superior esquerdo. A aplicação não disponibiliza arquivos de jogos.</p>

                    <h3>Controles</h3>
                    <Subtitulo>Atalhos do emulador:</Subtitulo>
                    <p>As teclas associadas ao emulador são <kbd>QWEASD</kbd> e os numerais <kbd>0123456789</kbd>. A função de cada tecla depende do jogo carregado.</p>
                    <Subtitulo>Atalhos da aplicação:</Subtitulo>
                    <ShortcutList>
                        <li><kbd>P</kbd> pausa ou retoma</li>
                        <li><kbd>G</kbd> abre o debug</li>
                        <li><kbd>H</kbd> abre ou fecha a ajuda</li>
                        <li><kbd>T</kbd> troca as cores da tela</li>
                        <li><kbd>R</kbd> reinicia a emulação</li>
                    </ShortcutList>
                    
                    <h3>Debug</h3>
                    <p>O painel de debug mostra informações sobre o emulador, incluindo as instruções executadas e os registradores alterados no momento.</p>

                    <h3>IPS</h3>
                    <p>IPS indica quantas instruções do programa são executadas por segundo e ajuda a acompanhar o desempenho do emulador. O valor atual aparece no painel de debug.</p>
                    
                </Content>
            </Dialog>
        </Backdrop>
    );
}

export default Ajuda;
