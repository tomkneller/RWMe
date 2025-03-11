import { StyleSheet, Text, Button, Image, FlatList, View, Alert, TouchableOpacity, SafeAreaView } from 'react-native';

import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';
import { Avatar } from '@rneui/themed';
import { AirbnbRating } from '@rneui/themed';
import AuthContext from '../AuthContext';
import { useContext } from 'react';
import { router } from 'expo-router';
import { StarRating } from '../../components/ui/StarRating';


export default function Profile() {
  const { user } = useContext(AuthContext);
  const { logout } = useContext(AuthContext); // Access the logout function from the context

  let accountName = "placeholder";
  const accountCreated = '01/01/2025';
  const accountRating = 4;

  if (user) {
    accountName = user.name;
  }

  const handleLogout = async () => {

    try {
      await logout(); // Call the logout function from the context
      router.replace("/(tabs)/loginScreen"); // Navigate after successful login
    } catch (error: any) {
      console.error("LogoutError:", error);
      Alert.alert('Error', error.message);
    }

  };

  //TODO: Placeholder Data: move this to pull from database
  const DATA = [
    {
      id: 'bd7acbea-c1b1-46c2-aed5-3ad53abb28ba',
      title: 'Great Guy',
      content: "This is my positive review of bob, he's a great guy",
      rating: 5,
    },
    {
      id: '3ac68afc-c605-48d3-a4f8-fbd91aa97f63',
      title: 'Awesome Dude',
      content: "This is my positive review of bob, he's a very nice man",
      rating: 4,

    },
    {
      id: '58694a0f-3da1-471f-bd96-145571e29d72',
      title: 'Great Route',
      content: "This is my positive review of bob, he's a great guy and makes good routes",
      rating: 5,

    },
    {
      id: '58694a0f-3da1-471f-bd96-145571e29d73',
      title: 'Rude',
      content: "This is my negative review of bob, he's a bad guy",
      rating: 2,

    },
  ];

  type ItemProps = { title: string, content: string, rating: number };

  const Item = ({ title, content, rating }: ItemProps) => (
    <View >
      <Text style={{ color: 'white', fontSize: 24 }}>{title}</Text>
      <Text style={{ color: 'white', fontSize: 10 }}>Rating: {rating}/5</Text>
      <Text style={{ color: 'white' }}>{content}</Text>
    </View>
  );

  function handleSendMessage(event: GestureResponderEvent): void {
    throw new Error('Function not implemented.');
  }

  function handleViewMeetups(event: GestureResponderEvent): void {
    throw new Error('Function not implemented.');
  }

  return (
    <View style={{ flex: 1, top: 50 }}>
      <Avatar
        size={'large'}
        rounded
        source={require('@/assets/images/avatar.png')}
        title="BP"
        containerStyle={{ backgroundColor: "blue", alignSelf: 'center' }}
      />
      <ThemedText type="title">{accountName}</ThemedText>
      <ThemedText>Member since: {accountCreated}</ThemedText>
      <StarRating rating={accountRating} />
      <ThemedText>Rating: {accountRating}/5</ThemedText>
      <View style={{ flexDirection: 'row' }}>
        <TouchableOpacity onPress={handleSendMessage} style={styles.button}>
          <Image source={require('@/assets/images/Icons/message_icon.png')} style={styles.image} />
          <Text>Send Message</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={handleViewMeetups} style={styles.button}>
          <Image source={require('@/assets/images/Icons/group_users_icon.png')} style={styles.image} />
          <Text>View Meetups</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={handleLogout} style={styles.button}>
          <Image source={require('@/assets/images/Icons/log_out_icon.png')} style={styles.image} />
          <Text>Log Out</Text>
        </TouchableOpacity>

      </View>
      <ThemedView>
        <ThemedText type="subtitle">Reviews</ThemedText>
        <FlatList
          scrollEnabled={true}
          data={DATA}
          renderItem={({ item }) => <Item title={item.title} content={item.content} rating={item.rating} />}
          keyExtractor={item => item.id}
        />
      </ThemedView>
    </View>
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
