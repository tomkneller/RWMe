import { Button, GestureResponderEvent, Modal, StyleSheet, TextInput, TouchableOpacity, View, Image, Text, FlatList, Pressable, ScrollView } from 'react-native';
import { RWMList } from '@/components/RWMList';
import { SafeAreaView } from 'react-native-safe-area-context'
import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';
import { useEffect, useState } from 'react';
// import { Picker } from '@react-native-picker/picker';
import { PacePicker } from '../../components/PacePicker';
// import { Input } from '@rneui/base';
// import { FAB } from '@rneui/themed';
import React from 'react';
import { useUnits } from '../../contexts/UnitContext';
// import { WheelPicker } from 'react-native-infinite-wheel-picker';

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

  const sortOptions = [
    { label: 'Distance Away', value: 'distanceAway' },
    { label: 'Route Distance', value: 'routeDistance' },
    { label: 'Start Date', value: 'startDate' },
  ];

  const terrainOptions = [
    { label: 'Any', value: 'any' },
    { label: 'Trail', value: 'trail' },
    { label: 'Road', value: 'road' },
    { label: 'Mixed', value: 'mixed' },
  ];

  const openModal = (filterType: string) => {
    setModalType(filterType);
    setVisible(true);
    setModalInput(''); // Reset input when opening for a new filter
  };

  const closeModal = () => {
    setVisible(false);
    setModalType('');
    setModalInput('');
  };

  const ModalComponent: React.FC<{ isVisible: boolean; modalType: string }> = ({ isVisible, modalType }) => {
    return (
      <Modal
        visible={isVisible}
        onRequestClose={() =>
          closeModal()
        }
        animationType="slide"
        transparent={true}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalCard}>
            <View style={styles.modalHeader}>
              <ThemedText type="title">{modalType === 'pace' ? 'Select Pace' : modalType === 'routeDistance' ? 'Select Distance' : modalType === 'withinDistance' ? 'Within' : modalType === 'sortBy' ? 'Sort By' : modalType === 'terrain' ? 'Terrain' : 'Select'}</ThemedText>
              <Pressable onPress={closeModal} style={styles.closeButton}><Text>Close</Text></Pressable>
            </View>

            <View style={styles.modalBody}>
              {modalType === 'withinDistance' && (
                <View style={styles.modalInputRow}>
                  <TextInput
                    style={styles.numberInput}
                    value={String(withinDistance)}
                    onChangeText={(v) => setWithinDistance(Number(v))}
                    keyboardType="numeric"
                  />
                  <ThemedText> {distanceUnit} </ThemedText>
                </View>
              )}

              {modalType === 'routeDistance' && (
                <FlatList
                  data={Array.from({ length: 51 }, (_, i) => i.toString())}
                  keyExtractor={(item) => item}
                  renderItem={({ item }) => (
                    <Pressable
                      style={[styles.optionItem, item === routeDistance ? styles.optionItemActive : null]}
                      onPress={() => {
                        setRouteDistance(item);
                        closeModal();
                      }}
                    >
                      <ThemedText>{item} {distanceUnit}</ThemedText>
                    </Pressable>
                  )}
                />
              )}

              {modalType === 'pace' && (
                <View>
                  <PacePicker onPaceChange={handlePaceChange} />
                </View>
              )}

              {modalType === 'sortBy' && (
                <ScrollView>
                  {sortOptions.map((opt) => (
                    <Pressable key={opt.value} style={[styles.optionItem, sortByType === opt.value ? styles.optionItemActive : null]} onPress={() => { setSortByType(opt.value); closeModal(); }}>
                      <ThemedText>{opt.label}</ThemedText>
                    </Pressable>
                  ))}
                </ScrollView>
              )}

              {modalType === 'terrain' && (
                <ScrollView>
                  {terrainOptions.map((opt) => (
                    <Pressable key={opt.value} style={[styles.optionItem, terrainType === opt.value ? styles.optionItemActive : null]} onPress={() => { setTerrainType(opt.value); closeModal(); }}>
                      <ThemedText>{opt.label}</ThemedText>
                    </Pressable>
                  ))}
                </ScrollView>
              )}
            </View>
          </View>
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
        <ThemedView style={styles.filterSheet}>
          <View style={styles.filterHeaderRow}>
            <ThemedText darkColor='true' type='title'>Search Filters</ThemedText>
            <Pressable onPress={() => setModalOpen(false)} style={styles.closeButton}><Text>Done</Text></Pressable>
          </View>

          <ScrollView contentContainerStyle={styles.filterBody}>
            <Pressable style={styles.filterRow} onPress={() => openModal('sortBy')}>
              <ThemedText darkColor='true' type='subtitle'>Sort By</ThemedText>
              <ThemedText darkColor='true'>{sortOptions.find(o => o.value === sortByType)?.label || 'Any'}</ThemedText>
            </Pressable>

            <Pressable style={styles.filterRow} onPress={() => openModal('pace')}>
              <ThemedText darkColor='true' type='subtitle'>Max Pace</ThemedText>
              <ThemedText darkColor='true'>{String(routePaceMins).padStart(2,'0')}:{String(routePaceSeconds).padStart(2,'0')} {routePaceUnits}</ThemedText>
            </Pressable>

            <Pressable style={styles.filterRow} onPress={() => openModal('terrain')}>
              <ThemedText darkColor='true' type='subtitle'>Terrain Type</ThemedText>
              <ThemedText darkColor='true'>{terrainOptions.find(t => t.value === terrainType)?.label || 'Any'}</ThemedText>
            </Pressable>

            <Pressable style={styles.filterRow} onPress={() => openModal('routeDistance')}>
              <ThemedText darkColor='true' type='subtitle'>Maximum Distance</ThemedText>
              <ThemedText darkColor='true'>{routeDistance} {distanceUnit}</ThemedText>
            </Pressable>

            <Pressable style={styles.filterRow} onPress={() => openModal('withinDistance')}>
              <ThemedText darkColor='true' type='subtitle'>Within</ThemedText>
              <ThemedText darkColor='true'>{withinDistance} {distanceUnit}</ThemedText>
            </Pressable>

            <ModalComponent isVisible={visible} modalType={modalType} />
          </ScrollView>

        </ThemedView >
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
  /* Modal styles */
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.4)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 16,
  },
  modalCard: {
    width: '100%',
    maxHeight: '80%',
    backgroundColor: '#fff',
    borderRadius: 12,
    overflow: 'hidden',
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#EEE',
    backgroundColor: '#FFF',
  },
  closeButton: {
    padding: 8,
  },
  modalBody: {
    padding: 12,
  },
  modalInputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  numberInput: {
    width: 100,
    height: 42,
    backgroundColor: '#F4F6F8',
    paddingHorizontal: 10,
    borderRadius: 8,
  },
  optionItem: {
    paddingVertical: 12,
    paddingHorizontal: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },
  optionItemActive: {
    backgroundColor: '#E8F0FF',
  },
  /* Filter sheet */
  filterSheet: {
    flex: 1,
    backgroundColor: '#F7F8FA',
    paddingTop: 20,
  },
  filterHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingBottom: 8,
    alignItems: 'center',
  },
  filterBody: {
    paddingHorizontal: 16,
    paddingBottom: 40,
  },
  filterRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  }
});
