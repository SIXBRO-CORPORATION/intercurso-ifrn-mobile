// Sigla do curso no escudo: duas palavras → iniciais ("Informática A" → "IA");
// uma palavra → duas primeiras letras ("Química" → "QU").
export function teamInitials(name: string): string {
    const words = name.trim().split(/\s+/).filter(Boolean);
    if (words.length === 0) return '?';
    const letters = words.length === 1 ? words[0].slice(0, 2) : `${words[0][0]}${words[1][0]}`;
    return letters.toLocaleUpperCase('pt-BR');
}
