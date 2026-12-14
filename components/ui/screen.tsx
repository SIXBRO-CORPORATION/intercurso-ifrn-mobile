import type { ReactNode } from 'react';
import { ScrollView, StyleSheet, View, type RefreshControlProps } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors, spacing } from '@/theme';
import { TAB_BAR_CONTENT_HEIGHT } from './tab-bar';

type ScreenProps = {
    children: ReactNode;
    scroll?: boolean;
    // Telas dentro das abas reservam o espaço da barra para o último item não ficar escondido.
    withTabBar?: boolean;
    refreshControl?: React.ReactElement<RefreshControlProps>;
    footer?: ReactNode;
};

export function Screen({ children, scroll = true, withTabBar = true, refreshControl, footer }: ScreenProps) {
    const insets = useSafeAreaInsets();
    const bottom = (withTabBar ? TAB_BAR_CONTENT_HEIGHT : 0) + insets.bottom + spacing.s24;

    return (
        <View style={[styles.screen, { paddingTop: insets.top }]}>
            {scroll ? (
                <ScrollView
                    contentContainerStyle={{ paddingBottom: bottom }}
                    refreshControl={refreshControl}
                    showsVerticalScrollIndicator={false}
                    keyboardShouldPersistTaps="handled"
                >
                    {children}
                </ScrollView>
            ) : (
                <View style={[styles.fill, { paddingBottom: bottom }]}>{children}</View>
            )}
            {footer}
        </View>
    );
}

const styles = StyleSheet.create({
    screen: {
        flex: 1,
        backgroundColor: colors.bg,
    },
    fill: {
        flex: 1,
    },
});
