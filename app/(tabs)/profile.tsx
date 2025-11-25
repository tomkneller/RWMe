import { StyleSheet, Text, Button, Image, FlatList, View, Alert, TouchableOpacity, Modal, ScrollView } from 'react-native';

import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';
// import { Avatar } from '@rneui/themed';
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
  const { location, locationError, loading } = useLocation();

  const { userId } = useLocalSearchParams();

  const { user } = useContext(AuthContext);
  const { logout } = useContext(AuthContext); // Access the logout function from the context


  const [meetupsModalVisible, setMeetupsModalVisible] = useState(false);
  const [routes, setRoutes] = useState<Route[]>();

  const [userProfileDetails, setUserProfileDetails] = useState<UserDetails>({ idusers: 0, name: "", email: "", phoneNo: 0 });


  if (!loading) {
    if (routes && location) {
      for (let index = 0; index < routes.length; index++) {
        routes[index].distFromUser = calculateDistance(location.coords.latitude, location.coords.longitude, routes[index].lat, routes[index].longi);
      }
    }
    else if (locationError) {
      console.error(locationError);
    }
  }

  async function getUserProfileDetails() {
    try {
      const targetId = userId ? parseInt(userId[0]) : user?.idusers;
      if (!targetId) {
        throw new Error('No user ID available');
      }
      
      const details = await getUserDetails(targetId);
      if (!details) {
        throw new Error('Could not fetch user details');
      }

      setUserProfileDetails(details);
    } catch (error) {
      console.error("Error getting user details:", error);
      setUserProfileDetails({ idusers: 0, name: "Not Found", email: "", phoneNo: 0 });
    }
  }


  useEffect(() => {
    const initProfile = async () => {
      try {
        // Prefer a userId param when present
        if (userId) {
          await getUserProfileDetails();
          return;
        }

        // If no userId param, use the logged-in user directly (faster & avoids extra navigation)
        if (user && user.idusers) {
          console.log('Using authenticated user for profile display', user.idusers);
          setUserProfileDetails({
            idusers: user.idusers,
            name: (user as any).name || (user as any).displayName || (user as any).email || 'Profile',
            email: (user as any).email || '',
            phoneNo: (user as any).phoneNo || 0,
          });

          // Also pre-fetch routes hosted by this user (non-blocking)
          getRouteByHost();
          return;
        }

        // If we get here there is no user information; let the UI show the login prompt
        console.log('No user information available for profile');
      } catch (error) {
        console.error('Error initializing profile:', error);
      }
    };

    initProfile();
  }, [userId, user, loading]);
  const accountCreated = '01/01/2025';
  const accountRating = 4;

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




  if (!user && !userId) {
    return (
      <ThemedView style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <ThemedText type="title">Please log in to view profiles</ThemedText>
        <TouchableOpacity
          style={[styles.actionButton, { marginTop: 20 }]}
          onPress={() => router.replace('/(tabs)/loginScreen')}>
          <ThemedText>Go to Login</ThemedText>
        </TouchableOpacity>
      </ThemedView>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View style={styles.avatarContainer}>
          {/* Use user avatar if present, otherwise fallback image */}
          <Image
            source={require('@/assets/images/avatar.png')}
            style={styles.avatar}
          />
        </View>

        <View style={styles.headerInfo}>
          <ThemedText type="title" style={styles.name}>
            {userProfileDetails?.name || 'Loading...'}
          </ThemedText>
          <View style={styles.metaRow}>
            <StarRating rating={accountRating} />
            <ThemedText style={styles.metaText}>Member since {accountCreated}</ThemedText>
          </View>

          <View style={styles.actionsRow}>
            {userProfileDetails?.idusers ? (
              <>
                <TouchableOpacity style={styles.primaryButton} onPress={handleViewMeetups}>
                  <ThemedText style={styles.primaryButtonText}>My Meetups</ThemedText>
                </TouchableOpacity>
                <TouchableOpacity style={styles.ghostButton} onPress={handleLogout}>
                  <ThemedText>Log Out</ThemedText>
                </TouchableOpacity>
              </>
            ) : (
              <>
                <TouchableOpacity style={styles.primaryButton} onPress={handleSendMessage}>
                  <ThemedText style={styles.primaryButtonText}>Message</ThemedText>
                </TouchableOpacity>
                <TouchableOpacity style={styles.ghostButton} onPress={handleViewMeetups}>
                  <ThemedText>View Meetups</ThemedText>
                </TouchableOpacity>
              </>
            )}
          </View>
        </View>
      </View>

      <View style={styles.reviewsSection}>
        <ThemedText type="subtitle" style={styles.sectionTitle}>Reviews</ThemedText>

        <FlatList
          data={DATA}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.reviewsList}
          renderItem={({ item }) => (
            <View style={styles.reviewCard}>
              <View style={styles.reviewHeader}>
                <ThemedText style={styles.reviewTitle}>{item.title}</ThemedText>
                <ThemedText style={styles.reviewRating}>{item.rating}/5</ThemedText>
              </View>
              <ThemedText style={styles.reviewContent}>{item.content}</ThemedText>
            </View>
          )}
          ListEmptyComponent={<ThemedText>No reviews yet.</ThemedText>}
        />
      </View>

      <Modal
        visible={meetupsModalVisible}
        transparent={false}
        onRequestClose={() => setMeetupsModalVisible(!meetupsModalVisible)}>
        <ScrollView style={{ height: 500 }}>
          {routes?.length && routes?.length >= 0 && !loading ? routes.map((route) => (
            <RWMListItem key={route.idroutes} routeData={route} />
          )) : <ThemedText>Loading...</ThemedText>}
        </ScrollView>
        <Button title="Close" onPress={() => setMeetupsModalVisible(!meetupsModalVisible)} />
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 40,
    backgroundColor: '#F7F8FA',
  },
  header: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    paddingBottom: 20,
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#E6E9EE',
    backgroundColor: '#fff',
  },
  avatarContainer: {
    marginRight: 16,
  },
  avatar: {
    width: 84,
    height: 84,
    borderRadius: 42,
    backgroundColor: '#ddd',
  },
  headerInfo: {
    flex: 1,
  },
  name: {
    fontSize: 20,
    fontWeight: '700',
    marginBottom: 6,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginBottom: 12,
  },
  metaText: {
    color: '#666',
    fontSize: 12,
  },
  actionsRow: {
    flexDirection: 'row',
    gap: 10,
  },
  primaryButton: {
    backgroundColor: '#007AFF',
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: 8,
  },
  primaryButtonText: {
    color: 'white',
    fontWeight: '600',
  },
  ghostButton: {
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: 8,
    backgroundColor: '#F1F3F8',
  },
  actionButton: {
    backgroundColor: 'lightblue',
    padding: 10,
    borderRadius: 8,
  },
  reviewsSection: {
    flex: 1,
    paddingHorizontal: 16,
    paddingTop: 18,
  },
  sectionTitle: {
    fontSize: 16,
    marginBottom: 12,
  },
  reviewsList: {
    paddingBottom: 24,
  },
  reviewCard: {
    backgroundColor: '#fff',
    padding: 12,
    borderRadius: 8,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOpacity: 0.04,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
    elevation: 1,
  },
  reviewHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 6,
  },
  reviewTitle: {
    fontWeight: '700',
  },
  reviewRating: {
    color: '#555',
  },
  reviewContent: {
    color: '#333',
    lineHeight: 18,
  },
  // legacy styles kept for compatibility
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
    padding: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  image: {
    width: 25,
    height: 25,
    resizeMode: 'contain',
  },
});
