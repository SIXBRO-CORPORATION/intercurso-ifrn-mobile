# UI e tema

Referência visual: `docs/00_guia-de-estilo/*.png` (marca/cores/tipografia, fundamentos/componentes, navegação/ícones/movimento, estados/feedback).

## Tokens (`@/theme`)

Sempre importar de `@/theme`; **sem hex, números mágicos de espaçamento ou fontes literais** em componentes.

| Token | Uso |
| --- | --- |
| `colors` | `primary #2F9E41`, `primaryDark`, `primarySoft`, `danger`, `warning`, `ink`, `textSecondary`, `textMuted`, `border`, `field`, `background`, `surface` |
| `spacing`, `radius` | escala de espaço e cantos |
| `shadows`, `liveGlow` | sombras; brilho do indicador "ao vivo" |
| `motion` | duração e easing de animações |
| `fontFamily`, `textStyles` | Poppins; variantes de texto |

App é só tema claro (`userInterfaceStyle: light`).

## Componentes base (reuse antes de criar)

- Texto: `ThemedText` com `variant` (`body`, `heading`, `caption`, `section`, `timer`, `overline`…). Não usar `<Text>` cru.
- `Button` (`variant`: solid/outline/soft…, `size`, `loading`), `Icon` (lucide + ícones próprios em `components/icons/`), `ListRow`, `FilterChips`, `MatchCard`.
- Formulário: `components/form/*` (`form-field`, `select-field`, `date-field`, `segmented`, `stepper`, `toggle`, `checkbox`).
- Overlays: `bottom-sheet` (`@gorhom/bottom-sheet`), `confirm-dialog`, toast via `useToast()` (`success/error/info`).
- Estados: `LoadingState`, `ErrorState`, `EmptyState`.
- Estilos com `StyleSheet.create` no fim do arquivo.

## Regras

- Toda tela com dados trata carregando, erro (com retry), vazio e sucesso.
- Alvos de toque ≥ 44pt; `accessibilityRole`/`accessibilityLabel` em elementos interativos sem texto; `accessibilityLiveRegion` em carregando/erro.
- Respeite áreas seguras (`react-native-safe-area-context`).
- Animações com `react-native-reanimated` usando `motion`.
- Confirmação obrigatória (`confirm-dialog`) para ações destrutivas ou irreversíveis (finalizar temporada/partida, rejeitar equipe, re-sortear).
