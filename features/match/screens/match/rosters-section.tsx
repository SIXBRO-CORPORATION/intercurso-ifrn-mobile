import { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { Pressable, Text } from '@/components/ui';
import { colors, radius, spacing } from '@/theme';
import type { MatchPublicResponse } from '@/types/match';

const TABS_HEIGHT = 36;
const TABS_PADDING = 3;
const CAPTAIN_ROLE = 'CAPTAIN';

// Elencos sem matrícula (a resposta pública nem traz). Some quando um dos lados ainda é "A definir".
export function RostersSection({ match }: { match: MatchPublicResponse }) {
    const [side, setSide] = useState<1 | 2>(1);
    if (!match.team1?.team_id || !match.team2?.team_id) return null;

    const players = side === 1 ? match.team1_players : match.team2_players;
    const tabs = [
        { key: 1 as const, label: match.team1.name },
        { key: 2 as const, label: match.team2.name },
    ];

    return (
        <View style={styles.section}>
            <Text variant="section">Elencos</Text>
            <View style={styles.tabs} accessibilityRole="tablist">
                {tabs.map((tab) => {
                    const active = tab.key === side;
                    return (
                        <Pressable
                            key={tab.key}
                            onPress={() => setSide(tab.key)}
                            haptic="select"
                            scale={false}
                            accessibilityRole="tab"
                            accessibilityState={{ selected: active }}
                            style={[styles.tab, active && styles.tabActive]}
                        >
                            <Text variant={active ? 'subtitleStrong' : 'subtitle'} color={active ? 'text' : 'textMuted'} numberOfLines={1}>
                                {tab.label}
                            </Text>
                        </Pressable>
                    );
                })}
            </View>
            <View>
                {players.length === 0 ? (
                    <Text variant="bodyRegular" color="textMuted" style={styles.player}>
                        Elenco ainda não divulgado.
                    </Text>
                ) : (
                    players.map((player, index) => (
                        <View key={player.user_id} style={[styles.player, index > 0 && styles.divider]}>
                            <Text variant="bodyRegular" numberOfLines={1} style={styles.name}>
                                {player.name}
                            </Text>
                            {player.role === CAPTAIN_ROLE ? (
                                <View style={styles.captain} accessibilityLabel="Capitã ou capitão">
                                    <Text variant="badge" color="onLight">
                                        C
                                    </Text>
                                </View>
                            ) : null}
                        </View>
                    ))
                )}
            </View>
        </View>
    );
}

const CAPTAIN_PADDING = 5;

const styles = StyleSheet.create({
    section: {
        paddingTop: spacing.s32,
        paddingHorizontal: spacing.screen,
        gap: spacing.s12,
    },
    tabs: {
        height: TABS_HEIGHT,
        flexDirection: 'row',
        padding: TABS_PADDING,
        borderRadius: TABS_HEIGHT / 2,
        backgroundColor: colors.surface,
    },
    tab: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: TABS_HEIGHT / 2 - TABS_PADDING,
        paddingHorizontal: spacing.s8,
    },
    tabActive: {
        backgroundColor: colors.raisedAlt,
    },
    player: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingVertical: spacing.s10,
    },
    divider: {
        borderTopWidth: StyleSheet.hairlineWidth,
        borderTopColor: colors.hairline,
    },
    name: {
        flex: 1,
    },
    captain: {
        paddingHorizontal: CAPTAIN_PADDING,
        paddingVertical: 1,
        borderRadius: radius.r4,
        backgroundColor: colors.textSoft,
    },
});
