
import { StyleSheet, Button, View, Text, Alert } from 'react-native';

export const Seperator = () => (
    <View style={styles.separator} />
)

const styles = StyleSheet.create({
    separator: {
        marginVertical: 8,
        borderBottomColor: '#737373',
        borderBottomWidth: StyleSheet.hairlineWidth,
    },
});