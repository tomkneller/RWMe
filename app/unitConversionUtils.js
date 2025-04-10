const milesToKm = 1.60934;
const kmToMiles = 1 / milesToKm;

export const convertKm = (kmValue, targetUnit) => {
    if (targetUnit === 'miles') {
        return kmValue * kmToMiles;
    }

    return kmValue;
};

export const convertMiles = (miValue, targetUnit) => {
    if (targetUnit === 'km') {
        return miValue * milesToKm;
    }

    return miValue;
};

/**
 * Convert seconds per kilometer to minutes per kilometer
 */
export const paceSecondsKmToMinPerKm = (secondsPerKm) => {
    return secondsPerKm / 60;
};

/**
 * Convert seconds per kilometer to minutes per mile
 */
export const paceSecondsPerKmToMinPerMi = (secondsPerKm) => {
    const secondsPerMi = secondsPerKm * milesToKm;
    return secondsPerMi / 60;
};

/**
 * Format pace in minutes to MM:SS format
 * 
 */
export const formatPace = (decimalMins) => {
    const totalSeconds = Math.round(decimalMins * 60);
    const mins = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;

    const formattedMins = String(mins).padStart(2, '0');
    const formattedSecs = String(seconds).padStart(2, '0');

    return `${formattedMins}:${formattedSecs}`;
};

/**
 * Convert base pace value (sec per km) to target display unit and format
 */
export const convertAndFormatPace = (paceInSecsPerKm, targetUnit) => {
    let decimalMins;
    let unitLabel = targetUnit;

    if (targetUnit === 'min/mi') {
        decimalMins = paceSecondsPerKmToMinPerMi(paceInSecsPerKm);
    }
    else {
        decimalMins = paceSecondsKmToMinPerKm(paceInSecsPerKm);
        unitLabel = 'min/km'
    }

    const formattedPace = formatPace(decimalMins);

    return { formattedPace, unitLabel };
};

/**
 * Converts seconds per Kilometer into seconds per Mile
 */
export const pacePerKmInSecToPerMiInSec = (secondsPerKm) => {

    const secondsPerMi = secondsPerKm * milesToKm;

    return secondsPerMi;
}

/**
 * Converts seconds per Mile into seconds per Kilometer
 */
export const pacePerMiInSecToPerKmInSec = (secondsPerMi) => {

    const secondsPerKm = secondsPerMi / milesToKm;

    return secondsPerKm;
}


