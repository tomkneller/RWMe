import { Button, GestureResponderEvent, Modal, StyleSheet, TextInput, TouchableOpacity, View, Image, Text } from 'react-native';
import { RWMList } from '@/components/RWMList';
import { SafeAreaView } from 'react-native-safe-area-context'
import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';
import { useState } from 'react';
import { Picker } from '@react-native-picker/picker';
import { PacePicker } from '../../components/PacePicker';
import { Input } from '@rneui/base';
import { FAB } from '@rneui/themed';
import React from 'react';
import { useUnits } from '../../contexts/UnitContext';

export default function HomeScreen() {
  const [withinDistance, setWithinDistance] = useState('');
  const [terrainType, setTerrainType] = useState('any');

  const [sortByType, setSortByType] = useState('any');

  const [routeDistance, setRouteDistance] = useState('');
  const [pace, setPace] = useState('');

  const [routePaceMins, setRoutePaceMins] = useState<string | undefined>('00');
  const [routePaceSeconds, setRoutePaceSeconds] = useState<string | undefined>('00');

  const [modalOpen, setModalOpen] = useState(false);

  const [visible, setVisible] = React.useState(true);

  const { distanceUnit } = useUnits();


  const handlePaceChange = (newValues: { mins: string | undefined, secs: string | undefined }) => {
    // setSelectedPaces(newValues);
    setRoutePaceMins(newValues.mins);
    setRoutePaceSeconds(newValues.secs);

  }


  function openFiltersModal(event: GestureResponderEvent): void {
    setModalOpen(true);
  }

  return (
    <View style={{ flex: 1, backgroundColor: '#007AFF' }}>
      <TouchableOpacity onPress={openFiltersModal} style={styles.button}>
        <Image source={require('@/assets/images/Icons/filter_funnel_icon.png')} style={styles.image} />
        <Text style={{ color: '#36454F' }}>Filters</Text>
      </TouchableOpacity>
      <Modal
        visible={modalOpen}
        animationType="slide"
        transparent={false}>
        <ThemedView >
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
              <ThemedText type='subtitle'>Max Pace: </ThemedText>
              <PacePicker onPaceChange={handlePaceChange} />
            </View>
            <View >
              <ThemedText type='subtitle'>Terrain: </ThemedText>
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
            <View >
              <ThemedText type='subtitle'>Maximum Distance: </ThemedText>
              <View style={{ flexDirection: 'row' }}>
                <TextInput style={{
                  backgroundColor: 'white',
                  width: 50,
                }}
                  // defaultValue='5'
                  value={routeDistance}
                  onChangeText={setRouteDistance}>
                </TextInput>
                <ThemedText> {distanceUnit}</ThemedText>
              </View>
            </View>
            <View >
              <ThemedText type='subtitle'>Within: </ThemedText>
              <View style={{ flexDirection: 'row' }}>
                <TextInput style={{
                  backgroundColor: 'white',
                  width: 50,
                }}
                  // defaultValue='5'
                  value={withinDistance}
                  onChangeText={setWithinDistance}>
                </TextInput>
                <ThemedText> {distanceUnit}</ThemedText>
              </View>
            </View>
          </View>
        </ThemedView>
        <Button title='Filter' onPress={() => setModalOpen(false)}></Button>
      </Modal>

      <RWMList dist={parseInt(withinDistance)} terrain={terrainType} rtDist={parseInt(routeDistance)} maxPace={routePaceMins + ':' + routePaceSeconds} sortBy={sortByType} />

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
});
