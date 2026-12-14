// Gera components/ui/icon/icon-paths.ts a partir de @material-symbols/svg-400 (Rounded, peso 400).
// Uso: node scripts/generate-icons.mjs. Para adicionar um ícone, inclua o nome em scripts/icons.json.
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const source = join(root, 'node_modules/@material-symbols/svg-400/rounded');
const { icons, aliases } = JSON.parse(readFileSync(join(root, 'scripts/icons.json'), 'utf8'));

const readPath = (file) => {
    const svg = readFileSync(join(source, file), 'utf8');
    const paths = [...svg.matchAll(/<path d="([^"]+)"/g)].map((match) => match[1]);
    if (paths.length === 0) throw new Error(`Sem <path> em ${file}`);
    return paths.join(' ');
};

const names = [...new Set(icons)].sort();
const missing = names.filter((name) => !existsSync(join(source, `${aliases[name] ?? name}.svg`)));
if (missing.length > 0) {
    console.error(`Ícones inexistentes: ${missing.join(', ')}`);
    process.exit(1);
}

const entries = names.map((name) => {
    const file = aliases[name] ?? name;
    return `    ${name}: { outline: '${readPath(`${file}.svg`)}', fill: '${readPath(`${file}-fill.svg`)}' },`;
});

writeFileSync(
    join(root, 'components/ui/icon/icon-paths.ts'),
    '// Gerado por scripts/generate-icons.mjs. Não edite à mão.\n' +
        `export const iconPaths = {\n${entries.join('\n')}\n} as const;\n\n` +
        'export type IconName = keyof typeof iconPaths;\n'
);
console.log(`${names.length} icons written`);
