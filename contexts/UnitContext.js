// contexts/UnitContext.js
import React, { createContext, useState, useContext, useEffect } from 'react';
// import AsyncStorage from '@react-native-async-storage/async-storage';
import { getLocales } from 'expo-localization';

const UnitContext = createContext();

export const UnitProvider = ({ children }) => {
    const [distanceUnit, setDistanceUnit] = useState('km'); // Default to 'km'

    const [paceUnit, setPaceUnit] = useState('min/km');

    // Load preference on mount
    useEffect(() => {
        const loadPreference = async () => {
            try {
                // const storedUnit = await AsyncStorage.getItem('distanceUnit');

                // const storedDistanceUnit = await AsyncStorage.getItem('distanceUnit');
                // const storedPaceUnit = await AsyncStorage.getItem('paceUnit');

                // if (storedUnit === null) {
                //     setDistanceUnit('km');
                // }
                // if (storedUnit !== null) {
                //     setDistanceUnit(storedUnit);
                // }

                // //Set default based on locale on first launch if no preference saved
                // if (storedUnit === null && getLocales()[0].distanceUnit === 'metric') {
                //     setDistanceUnit('miles');
                // }



                const initialDistanceUnit = storedDistanceUnit || (/*isMetricLocale ?*/ 'km' /*: 'miles'*/);
                const initialPaceUnit = storedPaceUnit || (/*isMetricLocale ?*/ 'min/km' /*: 'min/mi'*/);

                if (initialDistanceUnit === 'km' || initialDistanceUnit === 'miles') {
                    setDistanceUnit(initialDistanceUnit);
                }
                if (initialPaceUnit === 'min/km' || initialPaceUnit === 'min/mi') {
                    setPaceUnit(initialPaceUnit);
                }
            } catch (e) {
                console.error("Failed to load unit preference.", e);
            }
        };
        loadPreference();
    }, []);

    // Update and save distance unit
    const updateDistanceUnit = async (newUnit) => {
        try {
            if (newUnit === 'km' || newUnit === 'miles') {
                setDistanceUnit(newUnit);
                // await AsyncStorage.setItem('distanceUnit', newUnit);
            }
        } catch (e) {
            console.error("Failed to save unit preference.", e);
        }
    };

    // Update and save pace unit
    const updatePaceUnit = async (newUnit) => {
        try {
            if (newUnit === 'min/km' || newUnit === 'min/mi') {
                setPaceUnit(newUnit);
                // await AsyncStorage.setItem('paceUnit', newUnit);
            }
        } catch (e) {
            console.error("Failed to save unit preference.", e);
        }
    };

    return (
        <UnitContext.Provider value={{ distanceUnit, setDistanceUnit: updateDistanceUnit, paceUnit, setPaceUnit: updatePaceUnit }}>
            {children}
        </UnitContext.Provider>
    );
};

export const useUnits = () => useContext(UnitContext);

