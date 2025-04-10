import React from 'react';
import { Text } from "react-native";
import { useUnits } from '../contexts/UnitContext';
import { convertAndFormatPace } from '../app/unitConversionUtils';

// Props: paceInSecondsPerKm (number), style (optional text style)
const FormattedPace = ({ paceInSecondsPerKm }) => {
    const { paceUnit } = useUnits(); // Get 'min/km' or 'min/mi' from context

    // Get the formatted string and the correct unit label
    const { formattedPace, unitLabel } = convertAndFormatPace(paceInSecondsPerKm, paceUnit);

    return (
        <Text>
            {formattedPace} {unitLabel}
        </Text>
    );
};

export default FormattedPace;