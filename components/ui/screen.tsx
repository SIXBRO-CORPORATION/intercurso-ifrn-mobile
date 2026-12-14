import type { ReactNode } from 'react';
import { ScrollView, StyleSheet, View, type RefreshControlProps } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors, spacing } from '@/theme';
import { TAB_BAR_CONTENT_HEIGHT } from './tab-bar';

type ScreenProps = {
    children: ReactNode;
    scroll?: boolean;
    withTabBar?: boolean;
    refreshControl?: React.ReactElement<RefreshControlProps>;
    footer?: ReactNode;
    /** Floats above the content at the top of the screen without taking layout space. */
    overlay?: ReactNode;
};

export function Screen({ children, scroll = true, withTabBar = true, refreshControl, footer, overlay }: ScreenProps) {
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
            {overlay ? (
                <View pointerEvents="box-none" style={[styles.overlay, { top: insets.top }]}>
                    {overlay}
                </View>
            ) : null}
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
    overlay: {
        position: 'absolute',
        left: 0,
        right: 0,
    },
});
