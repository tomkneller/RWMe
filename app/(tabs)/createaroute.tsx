import { StyleSheet, Button, TextInput, View, Alert, Text, Image, TouchableOpacity } from 'react-native';
import React, { useContext, useEffect, useState } from 'react'
import ParallaxScrollView from '@/components/ParallaxScrollView';
import { ThemedText } from '@/components/ThemedText';
// import DateTimePicker, { AndroidNativeProps } from '@react-native-community/datetimepicker';

import * as DocumentPicker from 'expo-document-picker';
// import { Picker } from '@react-native-picker/picker';
import { createRoute, getUserName } from '../db-service';
import { getStartCoordinates, calculateDistances } from '../gpxParsingUtils';
import { router } from 'expo-router';
import AuthContext from '../AuthContext';
import { PacePicker } from '../../components/PacePicker';

import { Seperator } from '@/components/ui/Seperator'

import { convertAndFormatPace, formatPace, pacePerKmInSecToPerMiInSec, pacePerMiInSecToPerKmInSec } from '../unitConversionUtils';

interface PaceState {
  mins: string | undefined;
  secs: string | undefined;
}

export default function CreateARoute() {
  const [mode, setMode] = useState<AndroidNativeProps["mode"]>('date');
  const [show, setShow] = useState(false);

  const [routeNameText, setRouteNameText] = useState('');

  const [selectedTerrainType, setSelectedTerrainType] = useState("Mixed");
  let [routeDistance, setRouteDistance] = useState(0);
  let [routeStartLat, setRouteStartLat] = useState(0);
  let [routeStartLong, setRouteStartLong] = useState(0);
  const [date, setDate] = useState<Date>(new Date());
  const [fileContent, setFileContent] = useState('');
  const [validationErrors, setValidationErrors] = useState(['']);
  const [showPacePickerModal, setShowPacePickerModal] = useState(false);
  const [selectedPaces, setSelectedPaces] = useState<PaceState>({ mins: "01", secs: "00" });

  const [additionalDetails, setAdditionalDetails] = useState('');

  const [routePaceMins, setRoutePaceMins] = useState<number | undefined>(0);
  const [routePaceSeconds, setRoutePaceSeconds] = useState<number | undefined>(0);

  const [routePaceUnits, setRoutePaceUnits] = useState<string | undefined>('min/km');


  const { user } = useContext(AuthContext);
  let email = "placeholder";
  let accountName = "placeholder";


  async function getCurrentUserName(userId: number) {
    accountName = await getUserName(userId);
  }

  useEffect(() => {
    if (user && user.idusers) {
      email = user.email;

      getCurrentUserName(user.idusers);
    }

    if (fileContent) { // Check if fileContent has been updated (is not null)
      updateStartDist();
    }

  }, [fileContent]);

  const onDateChange = (event: any, selectedDate: Date | undefined) => {
    const currentDate = selectedDate;
    setShow(false);
    setDate(currentDate ?? new Date());
  };

  const handleRouteNameChange = (newRouteName: string) => {
    setRouteNameText(newRouteName); // Update the state with the new text
  };

  const handlePaceChange = (newValues: { mins: number | undefined, secs: number | undefined, units: string | undefined }) => {
    // setSelectedPaces(newValues);
    setRoutePaceMins(newValues.mins);
    setRoutePaceSeconds(newValues.secs);
    setRoutePaceUnits(newValues.units)
  };

  const handleDetailsChange = (newAdditionalDetails: string) => {
    setAdditionalDetails(newAdditionalDetails); // Update the state with the new text
  };

  const showMode = (currentMode: AndroidNativeProps["mode"]) => {
    setShow(true);
    setMode(currentMode);
  };

  const showDatepicker = () => {
    showMode('date');
  };

  const showTimepicker = () => {
    showMode('time');
  };

  const showPacePicker = () => {
    setShowPacePickerModal(true)
  }

  const handleSubmit = async () => {
    const errors: string[] = [];

    const startDate = date.toISOString().slice(0, 19).replace('T', ' ');

    if (!routeNameText) {
      errors.push("Route name is required");
    }
    if (!fileContent) {
      errors.push("Route is required");
    }
    if (!routePaceMins || routePaceMins == 0) {
      errors.push("Valid Pace is Required");
    }
    if (!startDate) {
      errors.push("Valid start date and time required");
    }
    if (!email) {
      errors.push("You need to be logged in.");
    }


    console.log(errors);

    if (errors.length > 0) {
      setValidationErrors(errors)

      Alert.alert("Theres a problem", errors.toString())

      return;
    }


    let totalPaceInSeconds = routePaceMins * 60 + routePaceSeconds;

    if (routePaceUnits == 'min/mi') { //Convert pace in second/mi to seconds/km (database uses seconds/km)
      totalPaceInSeconds = pacePerMiInSecToPerKmInSec(totalPaceInSeconds)
    }

    if (user && user.idusers) {
      await createRoute(routeNameText, routeDistance, totalPaceInSeconds, routeStartLat, routeStartLong, startDate, user.idusers, additionalDetails, fileContent, selectedTerrainType)

      router.push("/"); // Navigate home after successful route creation
    }
  }

  const readGPXRouteDistance = () => {
    setRouteDistance(calculateDistances(fileContent));
  }

  const readGPXRouteStartLoc = () => {
    setRouteStartLat(getStartCoordinates(fileContent).lat);
    setRouteStartLong(getStartCoordinates(fileContent).lon);
  }

  async function getDocumentAsString() {
    try {
      const result = await DocumentPicker.getDocumentAsync({
        copyToCacheDirectory: true,
        type: ["application/octet-stream"]
      });

      //Checking if file selection was not cancelled
      if (!result.canceled) {
        const successResult = result as DocumentPicker.DocumentPickerSuccessResult;
        const selectedFileContent = await fetch(successResult.assets[0].uri).then(r => r.text());
        // var XMLParser = require('react-xml-parser');
        // var xml = new XMLParser().parseFromString(selectedFileContent);
        // setFileContent(xml);
      }
      else {
        console.log("file selection cancelled");

      }
    } catch (error) {
      console.log("errored out", error);
    }
  }

  function updateStartDist() {
    readGPXRouteStartLoc();
    readGPXRouteDistance();
  }

  return (
    <ParallaxScrollView
      headerBackgroundColor={{ light: '#D0D0D0', dark: '#353636' }}
      headerImage={
        <Image source={require('@/assets/images/placeholdermap.png')} style={{ height: 310, width: '100%' }}></Image>
      }
    >
      <ThemedText type='title'>Create a new Route</ThemedText>

      {/* TODO: Route Name (mandatory) */}
      <ThemedText type='subtitle'>Event Name</ThemedText>
      <TextInput style={{ backgroundColor: 'white' }} placeholder='Route Name' onChangeText={handleRouteNameChange} value={routeNameText}></TextInput>

      <Seperator />
      {/* TODO: Start time (mandatory) - use time picker */}
      <ThemedText type='subtitle'>Time & Date</ThemedText>
      <View style={{ flexDirection: 'row', justifyContent: 'space-evenly' }}>
        <TouchableOpacity onPress={showDatepicker} style={styles.button}>
          <Image source={require('@/assets/images/Icons/calendar_icon.png')} style={styles.image} />
          <Text>Date</Text>
          <Text style={{ textAlign: 'center' }}>{date.toISOString().slice(0, 10).replace('T', ' ')}</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={showTimepicker} style={styles.button}>
          <Image source={require('@/assets/images/Icons/clock_icon.png')} style={styles.image} />
          <Text>Time</Text>
          <Text style={{ textAlign: 'center' }}>{date.toISOString().slice(10, 16).replace('T', ' ')}</Text>
        </TouchableOpacity>
      </View>

      {/* {show && (
        <DateTimePicker
          testID="dateTimePicker"
          value={date}
          mode={mode}
          is24Hour={true}
          onChange={onDateChange}
          minimumDate={new Date()}
        />
      )} */}

      <Seperator />

      {/* TODO: select gpx file (optional?) 
      should display as a box with select a file option
      */}
      <ThemedText type='subtitle'>Choose a GPX file for the route</ThemedText>
      <Button onPress={getDocumentAsString}
        title='pick a file'
      />
      <ThemedText type='default'>Distance: {routeDistance}</ThemedText>
      <ThemedText type='default'>Start Loc: {routeStartLat} {routeStartLong}</ThemedText>

      <Seperator />

      {/* Picker for estimated average pace */}
      <ThemedText type='subtitle'>Estimated Average Pace:</ThemedText>
      <View>
        <PacePicker onPaceChange={handlePaceChange} />
      </View>
      <View
        style={{
          flexDirection: 'row'
        }}>
        <ThemedText>{String(routePaceMins).padStart(2, '0')} : {String(routePaceSeconds).padStart(2, '0')}</ThemedText>

        <ThemedText type='default'> {routePaceUnits}</ThemedText></View>

      <Seperator />


      <ThemedText>{pacePerKmInSecToPerMiInSec(routePaceMins * 60 + routePaceSeconds)}</ThemedText>
      <ThemedText>{pacePerMiInSecToPerKmInSec(routePaceMins * 60 + routePaceSeconds)}</ThemedText>

      <ThemedText>{convertAndFormatPace(routePaceMins * 60 + routePaceSeconds, 'min/mi').formattedPace}</ThemedText>
      <ThemedText>{convertAndFormatPace(routePaceMins * 60 + routePaceSeconds, 'min/km').formattedPace}</ThemedText>



      {/* TODO: Terrain Type (app could smart select this based on gpx) */}
      <ThemedText type='subtitle'>Terrain Type</ThemedText>
      {/* <Picker
        style={{
          backgroundColor: 'white'
        }}
        selectedValue={selectedTerrainType}
        onValueChange={(itemValue, itemIndex) =>
          setSelectedTerrainType(itemValue)
        }>
        <Picker.Item label="Trail" value="trail" />
        <Picker.Item label="Road" value="road" />
        <Picker.Item label="Mixed" value="mixed" />
      </Picker> */}

      <Seperator />

      <TextInput style={{
        backgroundColor: 'white',
      }}
        multiline
        placeholder='any additional details?'
        maxLength={512}
        onChangeText={handleDetailsChange}
        value={additionalDetails}
      />
      <Button title='Create' onPress={() => { handleSubmit() }} />

    </ParallaxScrollView>
  );
}

const styles = StyleSheet.create({
  headerImage: {
    color: '#808080',
    bottom: -90,
    left: -35,
    position: 'absolute',
  },
  titleContainer: {
    flexDirection: 'row',
    gap: 8,
  },
  button: {
    width: 120,
    backgroundColor: 'lightblue',
    padding: 10, // Adjust padding as needed
    alignItems: 'center', // Center the image horizontally
    justifyContent: 'center', // Center the image vertically
  },
  image: {
    width: 25, // Adjust image width as needed
    height: 25, // Adjust image height as needed
    resizeMode: 'contain', // Or 'cover', 'stretch', etc.
  },
});


