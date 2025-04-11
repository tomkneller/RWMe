import { StyleSheet, Text, Button, Image, FlatList, View, Alert, TouchableOpacity, Modal, ScrollView } from 'react-native';

import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';
import { Avatar } from '@rneui/themed';
import AuthContext from '../AuthContext';
import { useContext, useEffect, useState } from 'react';
import { router, useLocalSearchParams } from 'expo-router';
import { StarRating } from '../../components/ui/StarRating';
import { getRoutesByHost, getUserDetails } from '../db-service';
import { RWMListItem } from '../../components/RWMListItem';
import { Route, UserDetails } from '../models';
import { calculateDistance } from '../filterUtils';
import { useLocation } from '../../hooks/useLocation';


export default function Profile() {
  const { location, locationError, loading: locationLoading } = useLocation();

  const { userId } = useLocalSearchParams();

  const { user } = useContext(AuthContext);
  const { logout } = useContext(AuthContext); // Access the logout function from the context


  console.log("itsame", user?.idusers);


  const [meetupsModalVisible, setMeetupsModalVisible] = useState(false);
  const [routes, setRoutes] = useState<Route[]>();

  const [userProfileDetails, setUserProfileDetails] = useState<UserDetails>({ idusers: -1, name: "", email: "", phoneNo: -1 });


  async function getUserProfileDetails() {
    const details = await getUserDetails(parseInt(userId[0]));

    setUserProfileDetails(details);
  }


  useEffect(() => {
    if (!userId) {
      const defaultUserId = user?.idusers;
      router.replace({ pathname: '/(tabs)/profile', params: { userId: defaultUserId } });
    }

    getUserProfileDetails();

  }, [userId, locationLoading]);

  console.log(userProfileDetails);


  let accountName = "placeholder";
  const accountCreated = '01/01/2025';
  const accountRating = 4;

  if (userProfileDetails) {
    // accountName = userProfileDetails.name;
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
  let DATA = [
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


  async function getRouteByHost() {
    const data = await getRoutesByHost(userProfileDetails.idusers);

    setRoutes(data);

  }


  if (!locationLoading) {
    if (routes && location) {
      for (let index = 0; index < routes.length; index++) {
        routes[index].distFromUser = calculateDistance(location.coords.latitude, location.coords.longitude, routes[index].lat, routes[index].longi);
      }
    } else {
      console.error(locationError);
    }
  }

  /**
   * TODO: should open send message modal
   */
  function handleSendMessage() {
    throw new Error('Function not implemented.');
  }

  function handleViewMeetups() {
    getRouteByHost();
    setMeetupsModalVisible(true);
  }


  console.log(userProfileDetails);


  return (
    <View style={{ flex: 1, top: 50 }}>
      <Avatar
        size={'large'}
        rounded
        source={require('@/assets/images/avatar.png')}
        title="BP"
        containerStyle={{ backgroundColor: "blue", alignSelf: 'center' }}
      />
      <ThemedText type="title">{userProfileDetails ? userProfileDetails.name : "test"}</ThemedText>
      <ThemedText>Member since: {accountCreated}</ThemedText>
      <StarRating rating={accountRating} />
      <ThemedText>Rating: {accountRating}/5</ThemedText>
      {userProfileDetails && user && userProfileDetails.email == user.email ? (
        <View style={{ flexDirection: 'row' }}>
          <TouchableOpacity onPress={handleViewMeetups} style={styles.button}>
            <Image source={require('@/assets/images/Icons/group_users_icon.png')} style={styles.image} />
            <Text>View My Meetups</Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={handleLogout} style={styles.button}>
            <Image source={require('@/assets/images/Icons/log_out_icon.png')} style={styles.image} />
            <Text>Log Out</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <View style={{ flexDirection: 'row' }}>
          <TouchableOpacity onPress={handleSendMessage} style={styles.button}>
            <Image source={require('@/assets/images/Icons/message_icon.png')} style={styles.image} />
            <Text>Send Message</Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={handleViewMeetups} style={styles.button}>
            <Image source={require('@/assets/images/Icons/group_users_icon.png')} style={styles.image} />
            <Text>View Meetups</Text>
          </TouchableOpacity>
        </View>)
      }
      <ThemedView>
        <ThemedText type="subtitle">Reviews</ThemedText>
        <FlatList
          scrollEnabled={true}
          data={DATA}
          renderItem={({ item }) => <Item title={item.title} content={item.content} rating={item.rating} />}
          keyExtractor={item => item.id}
        />
      </ThemedView>
      <Modal
        visible={meetupsModalVisible}
        transparent={false}
        onRequestClose={() => setMeetupsModalVisible(!meetupsModalVisible)}>
        <ScrollView style={{ height: 500, backgroundColor: '#007AFF' }}>
          {routes?.length && routes?.length >= 0 && !locationLoading && routes.map((route) => (
            <RWMListItem key={route.idroutes} routeData={route} />
          ))}
        </ScrollView>
        <Button title="close" onPress={() => setMeetupsModalVisible(!meetupsModalVisible)}></Button>
      </Modal>
    </View >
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
