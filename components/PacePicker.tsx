import ScrollPicker from "react-native-wheel-scrollview-picker";
import { ThemedText } from './ThemedText';
import { View } from 'react-native';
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
