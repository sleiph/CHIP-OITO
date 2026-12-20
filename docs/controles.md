# Controles

## Teclado do CHIP-8

O CHIP-8 original tem um teclado hexadecimal de 16 teclas (`0` a `F`), organizado em uma grade 4x4. Neste emulador, cada tecla do CHIP-8 corresponde a uma tecla do teclado do computador:

| CHIP-8 | Teclado |
|:------:|:-------:|
| `0` | `0` |
| `1` | `1` |
| `2` | `2` |
| `3` | `3` |
| `4` | `4` |
| `5` | `5` |
| `6` | `6` |
| `7` | `7` |
| `8` | `8` |
| `9` | `9` |
| `A` | `Q` |
| `B` | `W` |
| `C` | `E` |
| `D` | `A` |
| `E` | `S` |
| `F` | `D` |

A função de cada tecla depende da ROM carregada. Também é possível usar o teclado virtual da tela, que acende as teclas conforme são apertadas.

## Atalhos do emulador

| Tecla | Ação |
|:-----:|------|
| `P` | Pausa ou retoma a emulação |
| `R` | Reinicia a emulação |
| `G` | Abre o debug |
| `H` | Abre ou fecha a ajuda |
| `T` | Troca as cores da tela |
| `Esc` | Fecha o debug ou a ajuda |
| `→` | Executa o próximo input |

Os atalhos só são reconhecidos quando nenhuma tecla do CHIP-8 está pressionada. Com a ajuda aberta, os controles do jogo ficam desativados.

Os valores estão definidos em [`src/services/Inputs.ts`](../src/services/Inputs.ts) e os atalhos em [`src/App.tsx`](../src/App.tsx).

## Teclas por ROM

### Pong

Extraído das instruções `E0 A1` da ROM (veja [pong-instr.md](./roms/pong/pong-instr.md)).

| Jogador | Ação | Tecla do CHIP-8 | Tecla no emulador |
|---------|------|:---------------:|:-----------------:|
| 1 (esquerda) | Subir | `1` | `1` |
| 1 (esquerda) | Descer | `4` | `4` |
| 2 (direita) | Subir | `C` | `E` |
| 2 (direita) | Descer | `D` | `A` |

### Tetris

Extraído das instruções `E0 A1` e `E2 9E` da ROM (veja [tetris-instr.md](./roms/tetris/tetris-instr.md)).

| Ação | Tecla do CHIP-8 | Tecla no emulador |
|------|:---------------:|:-----------------:|
| Mover pra esquerda | `5` | `5` |
| Mover pra direita | `6` | `6` |
| Girar | `4` | `4` |
| Descer mais rápido | `7` | `7` |
