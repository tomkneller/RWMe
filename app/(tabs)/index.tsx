import { Button, GestureResponderEvent, Modal, StyleSheet, TextInput, TouchableOpacity, View, Image, Text } from 'react-native';
import { RWMList } from '@/components/RWMList';
import { SafeAreaView } from 'react-native-safe-area-context'
import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';
import { useEffect, useState } from 'react';
import { Picker } from '@react-native-picker/picker';
import { PacePicker } from '../../components/PacePicker';
import { Input } from '@rneui/base';
import { FAB } from '@rneui/themed';
import React from 'react';
import { useUnits } from '../../contexts/UnitContext';
import { WheelPicker } from 'react-native-infinite-wheel-picker';

export default function HomeScreen() {
  const [withinDistance, setWithinDistance] = useState(100);
  const [terrainType, setTerrainType] = useState('any');
  const { distanceUnit, paceUnit } = useUnits();

  const [sortByType, setSortByType] = useState('any');

  const [routeDistance, setRouteDistance] = useState('0');
  const [pace, setPace] = useState('');

  const [routePaceMins, setRoutePaceMins] = useState<number | undefined>(0);
  const [routePaceSeconds, setRoutePaceSeconds] = useState<number | undefined>(0);
  const [routePaceUnits, setRoutePaceUnits] = useState<string | undefined>(paceUnit);

  const [modalOpen, setModalOpen] = useState(false);
  const [modalType, setModalType] = useState('');
  const [modalInput, setModalInput] = useState('');


  const [visible, setVisible] = useState(false);


  const [selectedIndex, setSelectedIndex] = useState(0);
  const [selectedDistanceIndex, setSelectedDistanceIndex] = useState(0);



  const [distanceModalVisible, setDistanceModalVisible] = useState(false);
  const [paceModalVisible, setPaceModalVisible] = useState(false);
  const [withinModalVisible, setWithinModalVisible] = useState(false);



  const handlePaceChange = (newValues: { mins: number | undefined, secs: number | undefined, units: string | undefined }) => {
    // setSelectedPaces(newValues);
    setRoutePaceMins(newValues.mins);
    setRoutePaceSeconds(newValues.secs);
    setRoutePaceUnits(newValues.units);
  }


  function openFiltersModal(event: GestureResponderEvent): void {
    setModalOpen(true);
  }

  const values = Array.from({ length: 200 }, (_, i) => String(i));

  const openModal = (filterType) => {
    setModalType(filterType);
    setVisible(true);
    setModalInput(''); // Reset input when opening for a new filter
  };

  const closeModal = () => {
    setVisible(false);
    setModalType('');
    setModalInput('');
  };

  const ModalComponent = ({ isVisible, modalType }) => {
    return (
      <Modal
        visible={isVisible}
        onRequestClose={() =>
          closeModal()
        }
        animationType="slide"
        transparent={true}
      >
        <View style={styles.modalView}>
          {modalType === 'withinDistance' && (
            <View>
              <TextInput style={{
                backgroundColor: 'white',
                width: 150,
              }}
                // defaultValue='5'
                value={withinDistance}
                onChangeText={setWithinDistance}
                keyboardType="numeric"
              >
              </TextInput>
              <ThemedText> {distanceUnit} </ThemedText>
            </View>
          )}
          {modalType === 'routeDistance' && (
            <View>
              < WheelPicker data={values}
                containerStyle={styles.containerStyle}
                elementContainerStyle={{ height: 5 }}
                selectedIndex={selectedDistanceIndex}
                onChangeValue={(index, value) => {
                  console.log(value);
                  setRouteDistance(value);
                  setSelectedDistanceIndex(index);
                }}>
              </WheelPicker>
              <ThemedText style={{ verticalAlign: 'middle' }}>{distanceUnit}</ThemedText>
            </View>
          )}
          {modalType === 'pace' && (
            <View >
              <PacePicker onPaceChange={handlePaceChange} />
              <ThemedText style={{ verticalAlign: 'middle' }}>{distanceUnit}</ThemedText>
            </View>
          )}
        </View>
      </Modal>
    )
  }

  return (
    <View style={{ flex: 1, backgroundColor: '#007AFF' }}>
      <TouchableOpacity onPress={openFiltersModal} style={styles.button}>
        <Image source={require('@/assets/images/Icons/filter_funnel_icon.png')} style={styles.image} />
        <Text style={{ color: '#36454F' }}>Filters</Text>
      </TouchableOpacity>
      <Modal
        visible={modalOpen}
        presentationStyle='formSheet'
        animationType="slide"
        transparent={false}>
        <ThemedView >
          <ThemedText type='title'>Search Filters </ThemedText>
          <View style={{ flexDirection: 'column' }}>
            <View >
              <ThemedText type='subtitle'>Sort By: </ThemedText>
              <Picker
                style={{
                  backgroundColor: 'white'
                }}
                selectedValue={sortByType}
                onValueChange={(itemValue, itemIndex) =>
                  setSortByType(itemValue)
                }>
                <Picker.Item label="Distance Away" value="distanceAway" />
                <Picker.Item label="Route Distance" value="routeDistance" />
                <Picker.Item label="Start Date" value="startDate" />
              </Picker>
            </View>
            <View >
              <TouchableOpacity style={{ height: 50, backgroundColor: '#2c2c2c' }} onPress={() =>
                openModal('pace')
              }>
                <ThemedText type='subtitle'>Max Pace: </ThemedText>
                <ThemedText>{routePaceMins?.toString().padStart(2, "0")} : {routePaceSeconds?.toString().padStart(2, "0")} {routePaceUnits} </ThemedText>
              </TouchableOpacity>
            </View>
            <View >
              <View >
                <ThemedText type='subtitle'>Terrain Type: </ThemedText>
                <Picker
                  style={{
                    backgroundColor: 'white'
                  }}
                  selectedValue={terrainType}
                  onValueChange={(itemValue, itemIndex) =>
                    setTerrainType(itemValue)
                  }>
                  <Picker.Item label="Any" value="any" />
                  <Picker.Item label="Trail" value="trail" />
                  <Picker.Item label="Road" value="road" />
                  <Picker.Item label="Mixed" value="mixed" />
                </Picker>
              </View>
            </View>
            <View  >
              <TouchableOpacity style={{ height: 50, backgroundColor: '#2c2c2c' }} onPress={() =>
                openModal('routeDistance')
              }>
                <ThemedText type='subtitle'>Maximum Distance: </ThemedText>
                <ThemedText>{routeDistance} {distanceUnit}</ThemedText>
              </TouchableOpacity>
            </View>
            <View >
              <View >
                <TouchableOpacity style={{ height: 50, backgroundColor: '#2c2c2c' }} onPress={() =>
                  openModal('withinDistance')
                }>
                  <ThemedText type='subtitle'>Within: </ThemedText>
                  <ThemedText>{withinDistance} {distanceUnit} </ThemedText>
                </TouchableOpacity>
              </View>
              <ModalComponent isVisible={visible} modalType={modalType} />
            </View>
          </View>
        </ThemedView >
        <Button title='Filter' onPress={() => setModalOpen(false)}></Button>
      </Modal >
      <RWMList dist={withinDistance} terrain={terrainType} rtDist={parseInt(routeDistance)} maxPace={routePaceMins + ':' + routePaceSeconds} sortBy={sortByType} />
    </View >
  );
}

const styles = StyleSheet.create({
  titleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  reactLogo: {
    height: 178,
    width: 290,
    bottom: 0,
    left: 0,
    position: 'absolute',
  },
  button: {
    borderRadius: '5%',
    width: 120,
    backgroundColor: '#F0F0F0',
    padding: 10, // Adjust padding as needed
    alignItems: 'center', // Center the image horizontally
    justifyContent: 'center', // Center the image vertically
  },
  image: {
    width: 25, // Adjust image width as needed
    height: 25, // Adjust image height as needed
    resizeMode: 'contain', // Or 'cover', 'stretch', etc.
  },
  containerStyle: {
    backgroundColor: '#ffffff',
    width: 125,
    height: 25,
  },
  modalView: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#000000',
    width: 300,
    alignSelf: 'center',
    height: 300,
    top: '25 %'
  }
});
