import React, { useRef, useState } from 'react';
import { View, Text, FlatList, StyleSheet, NativeScrollEvent, NativeSyntheticEvent } from 'react-native';

interface ScrollPickerProps {
  data: (string | number)[];
  itemHeight?: number;
  onValueChange?: (value: string | number, index: number) => void;
  labelFormatter?: (item: string | number) => string;
  width?: number;
}

export default function ScrollPicker({
  data,
  itemHeight = 40,
  onValueChange,
  labelFormatter = (item) => String(item),
  width = 80,
}: ScrollPickerProps) {
  const flatListRef = useRef<FlatList>(null);
  const [selectedIndex, setSelectedIndex] = useState(0);

  const handleScroll = (e: NativeSyntheticEvent<NativeScrollEvent>) => {
    const contentOffsetY = e.nativeEvent.contentOffset.y;
    const index = Math.round(contentOffsetY / itemHeight);
    
    if (index >= 0 && index < data.length) {
      setSelectedIndex(index);
    }
  };

  const handleMomentumScrollEnd = (e: NativeSyntheticEvent<NativeScrollEvent>) => {
    const contentOffsetY = e.nativeEvent.contentOffset.y;
    const index = Math.round(contentOffsetY / itemHeight);
    
    if (index >= 0 && index < data.length) {
      setSelectedIndex(index);
      onValueChange?.(data[index], index);
    }
  };

  return (
    <View style={[styles.container, { width }]}>
      {/* Highlight box at top */}
      <View 
        style={[
          styles.highlight, 
          { 
            top: 0,
            height: itemHeight 
          }
        ]} 
      />

      <FlatList
        ref={flatListRef}
        data={data}
        keyExtractor={(_, idx) => `${idx}`}
        renderItem={({ item, index }) => (
          <View style={[styles.item, { height: itemHeight }]}>
            <Text
              style={[
                styles.itemText,
                index === selectedIndex && styles.selectedItemText,
              ]}
            >
              {labelFormatter(item)}
            </Text>
          </View>
        )}
        scrollEnabled={true}
        scrollEventThrottle={16}
        onScroll={handleScroll}
        onMomentumScrollEnd={handleMomentumScrollEnd}
        snapToInterval={itemHeight}
        snapToAlignment="start"
        decelerationRate="fast"
        showsVerticalScrollIndicator={false}
        showsHorizontalScrollIndicator={false}
        nestedScrollEnabled={false}
        contentContainerStyle={{
          paddingBottom: itemHeight * 3,
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    height: 160,
    backgroundColor: 'transparent',
    position: 'relative',
    justifyContent: 'center',
  },
  highlight: {
    position: 'absolute',
    left: 0,
    right: 0,
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderTopColor: '#2196F3',
    borderBottomColor: '#2196F3',
    zIndex: 10,
    backgroundColor: 'rgba(33, 150, 243, 0.1)',
  },
  item: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  itemText: {
    fontSize: 18,
    color: '#999',
    fontWeight: '400',
  },
  selectedItemText: {
    fontSize: 22,
    color: '#2196F3',
    fontWeight: '600',
  },
});
