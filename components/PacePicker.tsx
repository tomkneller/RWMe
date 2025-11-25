// import { WheelPicker } from 'react-native-infinite-wheel-picker';

import { ThemedText } from './ThemedText';
import { View, StyleSheet } from 'react-native';
import { useState } from 'react';

interface PaceType {
    mins: number | undefined;
    secs: number | undefined;
    units: string | undefined;
}

interface PacePickerProps {
    onPaceChange: (values: PaceType) => void;
}

export const PacePicker: React.FC<PacePickerProps> = ({ onPaceChange }) => {
    const [selectedPaceMins, setSelectedPaceMins] = useState<number | undefined>(0);
    const [selectedPaceSecs, setSelectedPaceSecs] = useState<number | undefined>(0);
    const [selectedPaceUnits, setSelectedPaceUnits] = useState<string | undefined>("min/km");

    const [selectedMinsIndex, setSelectedMinsIndex] = useState(0);
    const [selectedSecsIndex, setSelectedSecsIndex] = useState(0);
    const [selectedUnitsIndex, setSelectedUnitsIndex] = useState(0);

    const values = Array.from({ length: 60 }, (_, i) => String(i).padStart(2, '0'));

    const units = ['min/km', 'min/mi'];

    const handleMinsChange = (updatedMins?: string) => {
        setSelectedPaceMins(Number(updatedMins))

        if (onPaceChange) {
            onPaceChange({
                mins: Number(updatedMins),
                secs: selectedPaceSecs,
                units: selectedPaceUnits
            });
        }
    }

    const handleSecsChange = (updatedSecs?: string) => {
        setSelectedPaceSecs(Number(updatedSecs))

        if (onPaceChange) {
            onPaceChange({
                mins: selectedPaceMins,
                secs: Number(updatedSecs),
                units: selectedPaceUnits
            });
        }
    }


    const handleUnitsChange = (updatedUnits?: string) => {
        setSelectedPaceUnits(updatedUnits)

        if (onPaceChange) {
            onPaceChange({
                mins: selectedPaceMins,
                secs: selectedPaceSecs,
                units: updatedUnits
            })
        }

    }


    return (
        <View style={{ backgroundColor: '#353636', flexDirection: 'row', alignItems: 'center' }}>
            {/* <WheelPicker
                data={values}
                initialSelectedIndex={3}
                selectedIndex={selectedMinsIndex}
                onChangeValue={(i, mins) => {
                    handleMinsChange(mins);
                    setSelectedMinsIndex(i);
                }}
                containerStyle={styles.containerStyle}
                selectedLayoutStyle={styles.selectedLayoutStyle}
                elementTextStyle={styles.elementTextStyle}
            />
            <ThemedText>:</ThemedText>
            <WheelPicker
                data={values}
                selectedIndex={selectedSecsIndex}
                onChangeValue={(i, secs) => {
                    handleSecsChange(secs)
                    setSelectedSecsIndex(i);
                }}
                containerStyle={styles.containerStyle}
                selectedLayoutStyle={styles.selectedLayoutStyle}
                elementTextStyle={styles.elementTextStyle}
            />
            <WheelPicker
                infiniteScroll={false}
                data={units}
                selectedIndex={selectedUnitsIndex}
                onChangeValue={(i, units) => {
                    handleUnitsChange(units)
                    setSelectedUnitsIndex(i)
                }}
                containerStyle={styles.containerStyle}
                selectedLayoutStyle={styles.selectedLayoutStyle}
                elementTextStyle={styles.elementTextStyle}
            /> */}
        </View >
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        backgroundColor: '#fff',
        alignItems: 'center',
    },
    selectedLayoutStyle: {
        backgroundColor: '#d8d8d8',
        borderRadius: 2,
    },
    containerStyle: {
        backgroundColor: '#0000001a',
        width: 100,
    },
    elementTextStyle: {
        fontSize: 18,
        color: '#ffffff',
    },
});

// wrapperHeight = { 140}
// wrapperBackground = { 'transparent'}
// itemHeight = { 60}
// activeItemTextStyle = {{ color: 'white' }}
// highlightColor = "#d8d8d8"
// highlightBorderWidth = { 2}