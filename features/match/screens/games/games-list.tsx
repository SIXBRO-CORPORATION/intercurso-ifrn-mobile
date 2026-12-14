import { Fragment } from 'react';
import { View, type LayoutChangeEvent } from 'react-native';
import type { MatchListItemResponse } from '@/types/match-list';
import { MatchRow } from '../../components/match-row';
import { NowDivider } from '../../components/now-divider';
import type { OpenMatch } from '../../match-morph';

type GamesListProps = {
    matches: MatchListItemResponse[];
    // Só no dia de hoje a lista tem "Agora".
    showNow: boolean;
    offline: boolean;
    onOpenMatch: OpenMatch;
    onNowLayout: (y: number) => void;
};

// Ordem cronológica; "Agora" fica antes do primeiro jogo que ainda não começou.
export function GamesList({ matches, showNow, offline, onOpenMatch, onNowLayout }: GamesListProps) {
    const nowIndex = showNow ? matches.findIndex((match) => match.status === 'SCHEDULED') : -1;
    const handleNowLayout = (event: LayoutChangeEvent) => onNowLayout(event.nativeEvent.layout.y);

    return (
        <View>
            {matches.map((match, index) => (
                <Fragment key={match.match_id}>
                    {index === nowIndex && (
                        <View onLayout={handleNowLayout}>
                            <NowDivider offline={offline} />
                        </View>
                    )}
                    <MatchRow match={match} layout="games" divider={index > 0 && index !== nowIndex} offline={offline} onPress={onOpenMatch} />
                </Fragment>
            ))}
        </View>
    );
}
