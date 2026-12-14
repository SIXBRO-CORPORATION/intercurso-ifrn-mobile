// Paleta do protótipo (regra 60-30-10). Verde = acontecendo agora; amarelo = modo monitor; vermelho = só cartão
// vermelho e erro crítico.
export const colors = {
    bg: '#0e100f',
    surface: '#171a18',
    surfaceAlt: '#1c1f1d',
    field: '#202421',
    raised: '#262a27',
    raisedAlt: '#2a2e2b',
    toast: '#2a2e2b',
    sheet: '#1c1f1d',
    skeleton: '#1c1f1d',
    border: '#1f2321',
    divider: '#1c201e',
    handle: '#3a3f3c',
    text: '#f3f5f4',
    textSoft: '#c9cfcb',
    textMuted: '#a9b0ac',
    textFaint: '#7d8580',
    textDisabled: '#4a514d',
    live: '#34d27b',
    onLive: '#04140a',
    liveDim: '#2a3a31',
    monitor: '#f5c84b',
    monitorDim: '#2b2418',
    danger: '#ff453a',
    onLight: '#0e100f',
    scrim: 'rgba(0,0,0,0.55)',
    tabBar: 'rgba(14,16,15,0.94)',
    shadow: '#000000',
    transparent: 'transparent',
} as const;

export type ColorToken = keyof typeof colors;
