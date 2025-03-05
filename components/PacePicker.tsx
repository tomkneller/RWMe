import ScrollPicker from "react-native-wheel-scrollview-picker";
import { ThemedText } from './ThemedText';
import { View } from 'react-native';
import { useState } from 'react';

interface PaceType {
    mins: string | undefined;
    secs: string | undefined;
}

interface PacePickerProps {
    onPaceChange: (values: PaceType) => void;
}

export const PacePicker: React.FC<PacePickerProps> = ({ onPaceChange }) => {
    const [selectedPaceMins, setSelectedPaceMins] = useState<string | undefined>("00");
    const [selectedPaceSecs, setSelectedPaceSecs] = useState<string | undefined>("00");
    const [selectedPaceUnits, setSelectedPaceUnits] = useState<string | undefined>("min/km");


    const values = Array.from({ length: 60 }, (_, i) => String(i).padStart(2, '0'));

    const units = ['min/km', 'min/mi'];

    const handleMinsChange = (updatedMins?: string) => {
        setSelectedPaceMins(updatedMins)

        if (onPaceChange) {
            onPaceChange({ mins: updatedMins, secs: selectedPaceSecs });
        }
    }

    const handleSecsChange = (updatedSecs?: string) => {
        setSelectedPaceSecs(updatedSecs)

        if (onPaceChange) {
            onPaceChange({ mins: selectedPaceMins, secs: updatedSecs });
        }
    }


    const handleUnitsChange = (updatedUnits?: string) => {
        setSelectedPaceUnits(updatedUnits)

    }


    return (
        <View style={{ backgroundColor: '#353636', flexDirection: 'row', alignItems: 'center' }}>
            <ScrollPicker
                dataSource={values}
                selectedIndex={1}
                onValueChange={(mins) => {
                    handleMinsChange(mins)

                }}
                wrapperHeight={140}
                wrapperBackground={'transparent'}
                itemHeight={60}
                activeItemTextStyle={{ color: 'white' }}
                highlightColor="#d8d8d8"
                highlightBorderWidth={2}
            />
            <ThemedText>:</ThemedText>
            <ScrollPicker
                dataSource={values}
                selectedIndex={0}
                onValueChange={(secs) => {
                    handleSecsChange(secs)
                }}
                wrapperHeight={140}
                wrapperBackground={'transparent'}
                itemHeight={60}
                activeItemTextStyle={{ color: 'white' }}
                highlightColor="#d8d8d8"
                highlightBorderWidth={2}
            />
            <ScrollPicker
                dataSource={units}
                selectedIndex={0}
                onValueChange={(units) => {
                    handleUnitsChange(units)
                }}
                wrapperHeight={140}
                wrapperBackground={'transparent'}
                itemHeight={60}
                activeItemTextStyle={{ color: 'white' }}
                highlightColor="#d8d8d8"
                highlightBorderWidth={2}
            />
        </View >
    );
};
