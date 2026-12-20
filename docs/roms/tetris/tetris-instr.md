# Instruções

Decifrando as instruções do arquivo .rom, de acordo com a [tabela na página da Wikipédia do CHIP-8](https://en.wikipedia.org/wiki/CHIP-8).

## Endereços
### 02
#### 0
##### 0
A2 B4 - I = 2B4
##### 2 - chama 3E6: zera a pontuação
23 E6 - call(3E6)
##### 4 - chama 2B6: define teclas, y do chão e tempo de queda
22 B6 - call(2B6)
##### 6 - desenha o chão do poço (x de 1A a 25, y = 1F)
70 01 - V0 += 1
##### 8 
D0 11 - draw(V0,V1, 1)
##### A 
30 25 - if (V0 == 25) then skip
##### C 
12 06 - goto(206)
##### E - desenha as paredes do poço, de baixo pra cima (x = 1A e x = 25)
71 FF - V1 += FF

#### 1
##### 0
D0 11 - draw(V0,V1, 1)
##### 2
60 1A - V0 = 1A
##### 4
D0 11 - draw(V0,V1, 1)
##### 6
60 25 - V0 = 25
##### 8
31 00 - if (V1 == 0) then skip
##### A
12 0E - goto(20E)
##### C - sorteia o tipo da peça em V4 (00, 10, ..., 60: 7 peças); 70 é recusado
C4 70 - V4 = rand() & 70
##### E
44 70 - if (V4 != 70) then skip

#### 2
##### 0
12 1C - goto(21C)
##### 2 - sorteia a rotação (0 a 3)
C3 03 - V3 = rand() & 03
##### 4 - posição inicial da peça: x = 1E, y = 03
60 1E - V0 = 1E
##### 6
61 03 - V1 = 03
##### 8 - chama 25C: aponta I pro sprite da peça
22 5C - call(25C)
##### A - define o tempo de queda (V5)
F5 15 - delay_timer(V5)
##### C - desenha a peça; VF = 1 se colidiu
D0 14 - draw(V0,V1, 4)
##### E
3F 01 - if (Vf == 01) then skip

#### 3
##### 0 - sem colisão: vai ler as teclas
12 3C - goto(23C)
##### 2 - colidiu: a peça chegou ao fim. Apaga, sobe uma linha e redesenha (fixa a peça)
D0 14 - draw(V0,V1, 4)
##### 4
71 FF - V1 += FF
##### 6
D0 14 - draw(V0,V1, 4)
##### 8 - chama 340: procura linhas completas
23 40 - call(340)
##### A - volta pra sortear a próxima peça
12 1C - goto(21C)
##### C - tecla V7 (5) apertada: mover pra esquerda
E7 A1 - if (key() != V7) then skip
##### E
22 72 - call(272)

#### 4
##### 0 - tecla V8 (6) apertada: mover pra direita
E8 A1 - if (key() != V8) then skip
##### 2
22 84 - call(284)
##### 4 - tecla V9 (4) apertada: girar
E9 A1 - if (key() != V9) then skip
##### 6
22 96 - call(296)
##### 8 - tecla V2 (7) apertada: descer mais rápido (zera o tempo de queda)
E2 9E - if (key() == V2) then skip
##### A
12 50 - goto(250)
##### C
66 00 - V6 = 0
##### E
F6 15 - delay_timer(V6)

#### 5
##### 0 - espera o tempo de queda acabar
F6 07 - V6 = get_delay()
##### 2
36 00 - if (V6 == 0) then skip
##### 4
12 3C - goto(23C)
##### 6 - tempo acabou: apaga a peça e desce uma linha
D0 14 - draw(V0,V1, 4)
##### 8
71 01 - V1 += 1
##### A
12 2A - goto(22A)
##### C - subrotina: I = sprite da peça V4 com rotação V3
A2 C4 - I = 2C4 // início da tabela de sprites
##### E
F4 1E - I += V4

#### 6
##### 0
66 00 - V6 = 0
##### 2
43 01 - if (V3 != 1) then skip
##### 4
66 04 - V6 = 4
##### 6
43 02 - if (V3 != 2) then skip
##### 8
66 08 - V6 = 8
##### A
43 03 - if (V3 != 3) then skip
##### C
66 0C - V6 = 0C
##### E
F6 1E - I += V6

#### 7
##### 0 - end subrotina
00 EE - return
##### 2 - subrotina: mover pra esquerda (apaga, x -= 1, desenha)
D0 14 - draw(V0,V1, 4)
##### 4
70 FF - V0 += FF
##### 6
23 34 - call(334)
##### 8
3F 01 - if (VF == 1) then skip // esse aq
##### A - end subrotina
00 EE - return
##### C - colidiu: desfaz o movimento
D0 14 - draw(V0, V1, 4)
##### E
70 01 - V0 += 1

#### 8
##### 0
23 34 - call(334)
##### 2 - end subrotina
00 EE - return
##### 4 - subrotina: mover pra direita (apaga, x += 1, desenha)
D0 14 - draw(V0,V1, 4)
##### 6
70 01 - V0 += 1
##### 8
23 34 - call(334)
##### A
3F 01 - if (VF == 1) then skip
##### C - end subrotina
00 EE - 
##### E - colidiu: desfaz o movimento
D0 14 - draw(V0,V1, 4)

#### 9
##### 0
70 FF - V0 += FF
##### 2
23 34 - call(334)
##### 4 - end subrotina
00 EE - return
##### 6 - subrotina: girar (apaga, V3 += 1 até 3, recarrega o sprite, desenha)
D0 14 - draw(V0,V1, 4)
##### 8
73 01 - V3 += 1
##### A
43 04 - if (V3 != 4) then skip
##### C
63 00 - V3 = 0
##### E
22 5C - call(25C)

#### A
##### 0
23 34 - call(334)
##### 2
3F 01 - if(VF == 1) then skip
##### 4 - end subrotina
00 EE - return
##### 6 - colidiu: desfaz a rotação
D0 14 - draw(V0,V1, 4)
##### 8
73 FF - V3 += FF
##### A
43 FF - if(V3 != FF) then skip
##### C
63 03 - V3 = 3
##### E
22 5C - call(25C)

#### B
##### 0
23 34 - call(334)
##### 2
00 EE - return
##### 4 - dado: sprite de 1 pixel (80) usado nas bordas e pra testar células
80 00 - dado
##### 6 - subrotina: V7 = 5 (esquerda), V8 = 6 (direita), V9 = 4 (girar), V1 = 1F (y do chão), V5 = 10 (tempo de queda), V2 = 7 (descer)
67 05 - V7 = 5
##### 8
68 06 - V8 = 6
##### A
69 04 - V9 = 4
##### C
61 1F - V1 = 1F
##### E
65 10 - V5 = 10

#### C
##### 0
62 07 - V2 = 7
##### 2 - end subrotina
00 EE - return
##### 4 - dados de 2C4 a 333: sprites das 7 peças (16 bytes por peça, 4 rotações de 4 bytes). Peça 0 (T), rotação 0
40 E0 - dado
##### 6
00 00 - dado
##### 8 - rotação 1
40 C0 - dado
##### A
40 00 - dado
##### C - rotação 2
00 E0 - dado
##### E
40 00 - dado

#### D
##### 0 - rotação 3
40 60 - dado
##### 2
40 00 - dado
##### 4 - peça 1 (L), rotação 0
40 40 - dado
##### 6
60 00 - dado
##### 8 - rotação 1
20 E0 - dado
##### A
00 00 - dado
##### C - rotação 2
C0 40 - dado
##### E
40 00 - dado

#### E
##### 0 - rotação 3
00 E0 - dado
##### 2
80 00 - dado
##### 4 - peça 2 (J), rotação 0
40 40 - dado
##### 6
C0 00 - dado
##### 8 - rotação 1
00 E0 - dado
##### A
20 00 - dado
##### C - rotação 2
60 40 - dado
##### E
40 00 - dado

#### F
##### 0 - rotação 3
80 E0 - dado
##### 2
00 00 - dado
##### 4 - peça 3 (Z), rotação 0
40 C0 - dado
##### 6
80 00 - dado
##### 8 - rotação 1
C0 60 - dado
##### A
00 00 - dado
##### C - rotação 2
40 C0 - dado
##### E
80 00 - dado

### 03
#### 0
##### 0 - rotação 3
C0 60 - dado
##### 2
00 00 - dado
##### 4 - peça 4 (S), rotação 0
80 C0 - dado
##### 6
40 00 - dado
##### 8 - rotação 1
00 60 - dado
##### A
C0 00 - dado
##### C - rotação 2
80 C0 - dado
##### E
40 00 - dado

#### 1
##### 0 - rotação 3
00 60 - dado
##### 2
C0 00 - dado
##### 4 - peça 5 (O), rotação 0
C0 C0 - dado
##### 6
00 00 - dado
##### 8 - rotação 1
C0 C0 - dado
##### A
00 00 - dado
##### C - rotação 2
C0 C0 - dado
##### E
00 00 - dado

#### 2
##### 0 - rotação 3
C0 C0 - dado
##### 2
00 00 - dado
##### 4 - peça 6 (I), rotação 0
40 40 - dado
##### 6
40 40 - dado
##### 8 - rotação 1
00 F0 - dado
##### A
00 00 - dado
##### C - rotação 2
40 40 - dado
##### E
40 40 - dado

#### 3
##### 0 - rotação 3
00 F0 - dado
##### 2
00 00 - dado
##### 4 - subrotina: desenha a peça e espera um pouco (35 iterações)
D0 14 - draw(V0,V1, 4)
##### 6
66 35 - V6 = 35
##### 8
76 FF - V6 += FF
##### A
36 00 - if (V6 == 0) then skip
##### C
13 38 - goto(338)
##### E - end subrotina
00 EE - return

#### 4
##### 0 - subrotina: confere as linhas de V1 até V1 + 3 (no máximo 1E)
A2 B4 - I = 2B4
##### 2
8C 10 - VC = V1
##### 4
3C 1E - if (VC == 1E) then skip
##### 6
7C 01 - VC += 1
##### 8
3C 1E - if (VC == 1E) then skip
##### A
7C 01 - VC += 1
##### C
3C 1E - if (VC == 1E) then skip
##### E
7C 01 - VC += 1

#### 5
##### 0
23 5E - call(35E)
##### 2
4B 0A - if (VB != 0A) then skip
##### 4
23 72 - call(372)
##### 6
91 C0 - if (V1 != VC) then skip
##### 8 - end subrotina
00 EE - return
##### A
71 01 - V1 += 1
##### C
13 50 - goto(350)
##### E - subrotina: conta em VB os blocos da linha V1 (x de 1B a 24)
60 1B - V0 = 1B

#### 6
##### 0
6B 00 - VB = 0
##### 2
D0 11 - draw(V0,V1, 1)
##### 4
3F 00 - if (VF == 0) then skip
##### 6
7B 01 - VB += 1
##### 8
D0 11 - draw(V0,V1, 1)
##### A
70 01 - V0 += 1
##### C
30 25 - if (V0 == 25) then skip
##### E
13 62 - goto(362)

#### 7
##### 0 - end subrotina
00 EE - return
##### 2 - subrotina: apaga a linha V1 e desce tudo o que está acima
60 1B - V0 = 1B
##### 4
D0 11 - draw(V0,V1, 1)
##### 6
70 01 - V0 += 1
##### 8
30 25 - if (V0 == 25) then skip
##### A
13 74 - goto(374)
##### C
8E 10 - VE = V1
##### E
8D E0 - VD = VE

#### 8
##### 0
7E FF - VE += FF
##### 2
60 1B - V0 = 1B
##### 4
6B 00 - VB = 0
##### 6
D0 E1 - draw(V0,VE, 1)
##### 8
3F 00 - if (VF == 0) then skip
##### A
13 90 - goto(390)
##### C
D0 E1 - draw(V0,VE, 1)
##### E
13 94 - goto(394)

#### 9
##### 0
D0 D1 - draw(V0,VD, 1)
##### 2
7B 01 - VB += 1
##### 4
70 01 - V0 += 1
##### 6
30 25 - if (V0 == 25) then skip
##### 8
13 86 - goto(386)
##### A
4B 00 - if (VB != 0) then skip
##### C
13 A6 - goto(3A6)
##### E
7D FF - VD += FF

#### A
##### 0
7E FF - VE += FF
##### 2
3D 01 - if (VD == 1) then skip
##### 4
13 82 - goto(382)
##### 6 - apaga a pontuação antiga (3C0 duas vezes se não havia nada na tela)
23 C0 - call(3C0)
##### 8
3F 01 - if (VF == 1) then skip
##### A
23 C0 - call(3C0)
##### C - VA += 1 (mais uma linha) e desenha a nova pontuação
7A 01 - VA += 1
##### E
23 C0 - call(3C0)

#### B
##### 0 - a cada 8 linhas (VA & 7 == 4) o tempo de queda V5 diminui 2, até 4
80 A0 - V0 = VA
##### 2
6D 07 - VD = 7
##### 4
80 D2 - V0 &= VD
##### 6
40 04 - if (V0 != 4) then skip
##### 8
75 FE - V5 += FE
##### A
45 02 - if (V5 != 2) then skip
##### C
65 04 - V5 = 4
##### E - end subrotina
00 EE - return

#### C
##### 0 - subrotina: desenha VA (3 dígitos) em x = 32, y = 0
A7 00 - I = 700
##### 2
F2 55 - reg_dump(V2, &I)
##### 4
A8 04 - I = 804
##### 6
FA 33 - set_BCD(VA)
##### 8
F2 65 - reg_load(V2)
##### A
F0 29 - I = sprite_add[V0]
##### C
6D 32 - VD = 32
##### E
6E 00 - VE = 0

#### D
##### 0
DD E5 - draw(VD,VE, 5)
##### 2
7D 05 - VD += 5
##### 4
F1 29 - I = sprite_add[V1]
##### 6
DD E5 - draw(VD,VE, 5)
##### 8
7D 05 - VD += 5
##### A
F2 29 - I = sprite_add[V2]
##### C
DD E5 - draw(VD,VE, 5)
##### E
A7 00 - I = 700

#### E
##### 0
F2 65 - reg_load(V2, &I)
##### 2
A2 B4 - I = 2B4
##### 4
00 EE - return
##### 6 - subrotina: VA = 0 (pontuação), V0 = 19
6A 00 - VA = 0
##### 8
60 19 - V0 = 19
##### A - end subrotina
00 EE - return
##### C - dado: nunca é executado (fim do arquivo)
37 23 - dado

Os dois últimos bytes (`37 23`, em 3EC) vêm depois do último `return` (3EA) e nunca são executados.

## Teclas

As instruções `E0 A1` (`if (key() != VX) then skip`, pula a próxima instrução se a tecla **não** estiver apertada) e `E2 9E` (pula se estiver apertada) leem as teclas guardadas em V7, V8, V9 e V2 (valores definidos na subrotina 2B6):

| Endereço | Registrador | Tecla do CHIP-8 | Tecla no emulador | Ação |
|:--------:|:-----------:|:---------------:|:-----------------:|------|
| 23C | V7 | `5` | `5` | Mover pra esquerda |
| 240 | V8 | `6` | `6` | Mover pra direita |
| 244 | V9 | `4` | `4` | Girar |
| 248 | V2 | `7` | `7` | Descer mais rápido |

## Funcionamento

1. 200 a 21A: zera a pontuação, define as teclas e desenha o poço (colunas 1A a 25, linhas 00 a 1F).
2. 21C a 23A: sorteia uma peça e uma rotação, desenha em (1E, 3) e define o tempo de queda. Se o desenho colide, a peça é fixada na linha acima e o jogo segue pra próxima peça.
3. 23C a 25A: laço principal. Lê as teclas, espera o temporizador e desce a peça uma linha.
4. Cada movimento apaga a peça, altera V0, V1 ou V3 e desenha de novo (em 334). Se `VF = 1` (colisão, porque o desenho é por XOR), o movimento é desfeito.
5. 340 a 3A4: procura linhas completas (10 blocos). Uma linha completa é apagada e as de cima descem.
6. 3A6 a 3BE: cada linha somada incrementa VA. A cada 8 linhas o tempo de queda (V5) diminui, até o mínimo de 4.
7. 3C0 a 3E4: desenha o placar com 3 dígitos em x = 32.

A colisão é detectada só por `VF` depois de desenhar. Peças e paredes ficam na própria tela.

## Variáveis

V0 - posição x da peça (também x usado nos testes de linha)
V1 - posição y da peça (também a linha sendo conferida)
V2 - tecla de descer (7). Em 3C0 é usado pro placar, mas V0 a V2 são salvos e restaurados
V3 - rotação da peça (0 a 3)
V4 - tipo da peça (00 a 60, de 10 em 10)
V5 - tempo de queda (começa em 10, mínimo 4)
V6 - temporário (deslocamento da rotação, contador de espera)
V7 - tecla de mover pra esquerda (5)
V8 - tecla de mover pra direita (6)
V9 - tecla de girar (4)
Va - pontuação (linhas completas)
Vb - quantidade de blocos na linha conferida
Vc - última linha a conferir depois que a peça fixa
Vd - linha de destino ao descer as linhas (também máscara 07 em 3B2 e x do placar em 3C0)
Ve - linha de origem ao descer as linhas (também y do placar em 3C0)
Vf - colisão (resultado de `draw`)
