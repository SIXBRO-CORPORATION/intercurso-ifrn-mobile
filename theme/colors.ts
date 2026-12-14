// Paleta do protótipo (aba DS conferida contra as telas; em conflito valem as telas) (regra 60-30-10). Verde = acontecendo agora; amarelo = modo monitor;
// vermelho = cartão vermelho, erro e ação destrutiva. Token novo entra no DS primeiro.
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
    divider: '#262a27',
    // Separador entre linhas de lista (jogos, elencos, lances).
    hairline: '#1c201e',
    // Separador dentro de card (local / formato da partida).
    cardDivider: '#222623',
    borderStrong: '#3a3f3c',
    handle: '#3a3f3c',
    goat: '#050605',
    text: '#f3f5f4',
    textSoft: '#c9cfcb',
    textMuted: '#a9b0ac',
    textFaint: '#7d8580',
    textDisabled: '#4a514d',
    live: '#34d27b',
    onLive: '#04140a',
    liveDim: '#2a3a31',
    liveTint: '#1f3a2a',
    liveDark: '#0b6e38',
    // Halo do ponto "Ao vivo" e brilho do card quando sai gol.
    liveHalo: 'rgba(52,210,123,0.18)',
    // Lance que acabou de chegar na linha do tempo: fundo da linha e do minuto.
    liveFlash: 'rgba(52,210,123,0.14)',
    // O mesmo verde, transparente: ponto de partida da animação (interpolar de 'transparent' escurece).
    liveFlashClear: 'rgba(52,210,123,0)',
    liveFlashMinute: '#132b1e',
    monitor: '#f5c84b',
    monitorDim: '#2b2418',
    danger: '#ff453a',
    // Cartão amarelo nos lances: mesma cor do monitor, mas é outro significado.
    cardYellow: '#f5c84b',
    dangerButton: '#c42b22',
    onDanger: '#ffffff',
    dangerText: '#ff8a80',
    dangerTint: 'rgba(255,105,97,0.14)',
    medalGold: '#f5c84b',
    medalSilver: '#c9cfcb',
    medalBronze: '#d39a5e',
    shieldNeutral: '#262a27',
    onLight: '#0e100f',
    scrim: 'rgba(0,0,0,0.55)',
    tabBar: 'rgba(14,16,15,0.94)',
    shadow: '#000000',
    transparent: 'transparent',
} as const;

export type ColorToken = keyof typeof colors;

// Escudos dos cursos: tons escuros de mesma luminosidade, para nenhum curso chamar mais atenção.
// Turma B usa a cor do curso; fora dos grupos o escudo é shieldNeutral.
export const courseShields = {
    QU: '#2a3a31',
    ED: '#3d3024',
    IN: '#25334a',
    PG: '#3a3424',
    EL: '#40362a',
    AD: '#3a2a38',
    GE: '#3c2a2a',
    MC: '#233a3a',
    CA: '#2c3a26',
    MM: '#36294a',
    MI: '#3a3030',
} as const;

export type CourseCode = keyof typeof courseShields;
