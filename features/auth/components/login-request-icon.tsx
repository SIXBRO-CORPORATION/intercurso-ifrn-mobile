import { StyleSheet, View } from 'react-native';
import { Icon, Text, type IconName } from '@/components/ui';
import { colors, sizes } from '@/theme';
import { teamInitials } from '@/utils/team-initials';

type LoginRequestIconProps = { icon: IconName; name?: never } | { name: string; icon?: never };

export function LoginRequestIcon(props: LoginRequestIconProps) {
    return (
        <View style={styles.circle} accessibilityElementsHidden importantForAccessibility="no-hide-descendants">
            {props.name !== undefined ? (
                <Text variant="markLarge" color="textSoft">
                    {teamInitials(props.name)}
                </Text>
            ) : (
                <Icon name={props.icon} size={sizes.iconLarge} color={colors.text} />
            )}
        </View>
    );
}

const styles = StyleSheet.create({
    circle: {
        width: sizes.requestIcon,
        height: sizes.requestIcon,
        borderRadius: sizes.requestIcon / 2,
        backgroundColor: colors.raisedAlt,
        alignItems: 'center',
        justifyContent: 'center',
    },
});
