import React from 'react';
import { Text } from "react-native";
import { useUnits } from '../contexts/UnitContext';
import { convertKm } from '../app/unitConversionUtils';

const FormattedDist = (props: { distanceInKm: number }) => {
    const { distanceUnit } = useUnits();
    const distanceInKm = props.distanceInKm;


    const dispValue = convertKm(distanceInKm, distanceUnit);
    const dispUnit = distanceUnit;

    const formattedVal = dispValue.toFixed(2);

    return (
        <Text>
            {formattedVal} {dispUnit}
        </Text>
    )
};

export default FormattedDist;