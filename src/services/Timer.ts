import type { Dispatch, SetStateAction } from 'react';
import beep from '../assets/67619_beep.flac';

export interface ITimer {
    DT: number,
    ST: number,
    track: HTMLAudioElement,
    setter: Dispatch<SetStateAction<number[]>> | null,
};

const timer : ITimer = {
    DT: 0,
    ST: 0,
    track: new Audio(beep),
    setter: null
};

let timerInterval: number | null = null;

export const IniciarTimer = function(setter: React.Dispatch<React.SetStateAction<number[]>>) {
    timer.setter = setter;
    updateTimers([0, 0]);
    
    if (timerInterval !== null) {
        clearInterval(timerInterval);
    }
    
    timerInterval = setInterval(() => {
        if (timer.DT === 0 && timer.ST === 0)
            return;
        // cada tick desconta 1 dos timers
        updateTimers([Math.max(timer.DT - 1, 0), Math.max(timer.ST - 1, 0)]);
    }, 1000/60); // 60Hz padrao do CHIP-8
};

export const ReiniciarTimer = function() {
    timer.setter?.(null as unknown as number[]);
    timer.DT = 0;
    timer.ST = 0;
    updateTimers([0, 0]);
}

export const updateTimers = function(arr: Array<number>) {
    timer.DT = arr[0];
    timer.ST = arr[1];
    timer.setter?.(arr);

    // o som toca enquanto ST for maior que zero
    if (timer.ST > 0)
        tocarSom();
    else
        pararSom();
};

const tocarSom = function() {
    if (!isTocando(timer.track))
        // play() é rejeitado se o som for pausado antes de começar
        timer.track.play().catch(() => {});
};

const pararSom = function() {
    if (isTocando(timer.track)) {
        timer.track.pause();
        timer.track.currentTime = 0; // o proximo beep começa do inicio
    }
};

export const setDelay = function(delay: number) {
    updateTimers([delay, timer.ST]);
};

export const setSom = function(som: number) {
    updateTimers([timer.DT, som]);
};

export const isTocando = function(sound: HTMLAudioElement) {
    return !sound.paused;
};

export const getDT = function(): number {
    return timer.DT;
}
