import type { IconName } from '@/components/ui';
import { displayName } from '@/utils/person-name';

export type LoginReason =
    | { kind: 'notify'; home: string; away: string }
    | { kind: 'register' }
    | { kind: 'join' }
    | { kind: 'live' };

export type LoginCopy = {
    icon: IconName;
    title: string;
    text: string;
    finish: string;
};

export function loginCopy(reason: LoginReason): LoginCopy {
    switch (reason.kind) {
        case 'notify':
            return {
                icon: 'notifications',
                title: 'Entre para ser avisado',
                text: `Avisamos quando ${reason.home} x ${reason.away} começar. É só usar sua conta do SUAP.`,
                finish: 'ativar o aviso',
            };
        case 'register':
            return {
                icon: 'groups',
                title: 'Entre para inscrever sua equipe',
                text: 'A equipe fica ligada à sua conta do SUAP. Você vira o capitão.',
                finish: 'inscrever sua equipe',
            };
        case 'join':
            return {
                icon: 'link',
                title: 'Entre para entrar na equipe',
                text: 'A vaga fica ligada à sua conta do SUAP.',
                finish: 'entrar na equipe',
            };
        case 'live':
            return {
                icon: 'bolt',
                title: 'Entre para ver os lances na hora',
                text: 'Com a sua conta do SUAP, o jogo chega ao vivo mesmo com a rede cheia.',
                finish: 'ver o jogo ao vivo',
            };
        default: {
            const unreachable: never = reason;
            return unreachable;
        }
    }
}

export const LOGIN_FAILED_COPY = {
    icon: 'person_alert',
    title: 'Não deu para entrar',
    text: 'O SUAP não confirmou sua conta. Se você tem vínculo ativo com o IFRN, tente de novo em instantes.',
} as const satisfies Omit<LoginCopy, 'finish'>;

export function expiredCopy(name: string, reason: LoginReason): { title: string; text: string } {
    const first = displayName(name).split(' ')[0] ?? name;
    return {
        title: `Entre de novo, ${first}`,
        text: `Faz tempo que você não abre o app. Entre para terminar de ${loginCopy(reason).finish}.`,
    };
}
