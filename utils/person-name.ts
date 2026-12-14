const LOWERCASE_PARTICLES = new Set(['da', 'das', 'de', 'do', 'dos', 'e']);

export function displayName(name: string): string {
    return name
        .trim()
        .toLocaleLowerCase('pt-BR')
        .split(/\s+/)
        .map((word, index) =>
            index > 0 && LOWERCASE_PARTICLES.has(word) ? word : word.charAt(0).toLocaleUpperCase('pt-BR') + word.slice(1),
        )
        .join(' ');
}
