// screens/SettingsScreen.js
import React from 'react';
import { View, Text, Switch, StyleSheet } from 'react-native'; // Or use SegmentedControl
import { useUnits } from '../../contexts/UnitContext';

const UserSettings = () => {
    const { distanceUnit, setDistanceUnit, setPaceUnit } = useUnits();
    const isMiles = distanceUnit === 'miles';

    const toggleDistanceUnit = (value: boolean) => {
        setDistanceUnit(value ? 'miles' : 'km');
    };

    const togglePaceUnit = (value: boolean) => {
        setPaceUnit(value ? 'min/mi' : 'min/km');
    };

    const toggleUnit = (value: boolean) => {
        toggleDistanceUnit(value);
        togglePaceUnit(value);
    };

    return (
        <View style={styles.container}>
            <Text style={styles.label}>Distance Unit</Text>
            <View style={styles.switchContainer}>
                <Text>Kilometers</Text>
                <Switch
                    trackColor={{ false: "#767577", true: "#81b0ff" }}
                    thumbColor={isMiles ? "#f5dd4b" : "#f4f3f4"}
                    ios_backgroundColor="#3e3e3e"
                    onValueChange={toggleUnit}
                    value={isMiles}
                />
                <Text>Miles</Text>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: { padding: 20, backgroundColor: 'white' },
    label: { fontSize: 16, marginBottom: 10 },
    switchContainer: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 20 }
    // Add other styles
});

export default UserSettings;