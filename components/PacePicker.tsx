import { ThemedText } from './ThemedText';
import { View, StyleSheet } from 'react-native';
import { useState } from 'react';
import ScrollPicker from './ScrollPicker';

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

    const minutes = Array.from({ length: 20 }, (_, i) => i);     // 0–19
    const seconds = [0, 15, 30, 45];                             // or 0–59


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

    const generatePaceOptions = () => {
  const paceList: string[] = [];
  for (let min = 3; min <= 8; min++) {
    for (let sec = 0; sec < 60; sec += 15) {
      paceList.push(`${min}:${sec.toString().padStart(2, '0')}`);
    }
  }
  return paceList;
};


    return (
             <View style={{  flexDirection: 'row', alignItems: 'baseline' }}>
            <ScrollPicker
             data={values}
                   onValueChange={(val, i) => {
                    handleMinsChange(String(val))
                    setSelectedMinsIndex(i);
                }}
            />
                  
            <ThemedText style={{color: 'black'}}>:</ThemedText>

            <ScrollPicker
                data={seconds}
                onValueChange={(val, i) => {
                    handleSecsChange(String(val))
                    setSelectedSecsIndex(i);
                }}
            />

             <ScrollPicker
                data={units}
                onValueChange={(val, i) => {
                    handleUnitsChange(String(val))
                    setSelectedUnitsIndex(i);
                }}
            />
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