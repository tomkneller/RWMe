import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';
import { StyleSheet, Text, Button, GestureResponderEvent, Image, View, TouchableOpacity } from 'react-native';
import { Route } from '../app/models';
import { createRequest, getUser } from '../app/db-service';
import { useContext, useState } from 'react';
import AuthContext from '../app/AuthContext';
import { AttendeeStack } from './ui/AttendeeStack';

export const RWMListItem: React.FC<{
    routeData: Route;
}> = ({ routeData: { idroutes, routeName, lat, longi, distance, pace, host_id, distFromUser } }) => {

    const { user } = useContext(AuthContext);

    const [userName, setUserName] = useState('')

    async function getHostName() {
        const hostName = await getUser(host_id);

        setUserName(hostName);
    }

    getHostName();

    function requestJoin(route_id: number, sender_id: number): void {
        console.log('request join', route_id);
        createRequest(route_id, sender_id);
    }

    function handleSendMessage(event: GestureResponderEvent): void {
        throw new Error('Function not implemented.');
    }


    //TODO: replace with actual data
    const attendees = [
        { name: 'a', profilePic: require("@/assets/images/avatar.png") },
        { name: 'b', profilePic: require("@/assets/images/avatar.png") },
        { name: 'c', profilePic: require("@/assets/images/avatar.png") },
        { name: 'd', profilePic: require("@/assets/images/avatar.png") },
        { name: 'e', profilePic: require("@/assets/images/avatar.png") },
        { name: 'f', profilePic: require("@/assets/images/avatar.png") },
        { name: 'g', profilePic: require("@/assets/images/avatar.png") },
        { name: 'h', profilePic: require("@/assets/images/avatar.png") },
        { name: 'i', profilePic: require("@/assets/images/avatar.png") },
        { name: 'j', profilePic: require("@/assets/images/avatar.png") },
    ]

    return (
        <ThemedView style={{ backgroundColor: '#ffffff', marginTop: 5, borderRadius: '5%', padding: '5%', boxShadow: 'rgba(0, 0, 0, 0.35) 0px 5px 15px' }}>
            <ThemedText type='subtitle' style={{
                color: '#36454F'
            }}>{routeName}
            </ThemedText>
            <View style={{ flex: 1, flexDirection: 'row' }}>
                <Image style={{ height: 25, width: 25, margin: 4 }} source={require("@/assets/images/avatar.png")} />
                <ThemedText style={styles.containerContentHeader} type='defaultSemiBold'>Host: </ThemedText>
                <ThemedText style={styles.containerContentText} id='routeHost'>{userName}</ThemedText>
            </View>
            <View style={{ flexDirection: 'row', justifyContent: 'space-evenly' }}>
                <View style={{ flexDirection: 'column' }}>
                    <ThemedText style={styles.containerContentHeader} type='defaultSemiBold'>Distance away:</ThemedText>
                    {/* <ThemedText id='distanceFromUser'>{item.distanceFromUser} miles</ThemedText> */}
                    <ThemedText style={styles.containerContentText} id='distanceFromUser'>{distFromUser.toFixed(2)} Km</ThemedText>
                </View>
                <View style={{ flexDirection: 'column' }}>
                    <ThemedText style={styles.containerContentHeader} type='defaultSemiBold'>Route Distance:</ThemedText>
                    <ThemedText style={styles.containerContentText} id='routeDistance'>{distance} miles</ThemedText>
                </View>
                <View style={{ flexDirection: 'column' }}>
                    <ThemedText style={styles.containerContentHeader} type='defaultSemiBold'>Estimated Pace:</ThemedText>
                    <ThemedText style={styles.containerContentText} id='routePace'>{pace} min/mi</ThemedText>
                </View>
            </View>
            <Image style={{ height: 150, width: '100%', flex: 1, justifyContent: 'center' }} source={{ uri: `https://maps.googleapis.com/maps/api/staticmap?size=400x400&center=${lat},${longi}&zoom=12&key=` }} />
            <AttendeeStack attendees={attendees}></AttendeeStack>
            <View style={{ flexDirection: 'row' }}>
                <TouchableOpacity onPress={() => requestJoin(idroutes, user.idusers)} style={styles.button}>
                    <Image source={require('@/assets/images/Icons/group_users_icon.png')} style={styles.image} />
                    <Text style={styles.buttonText}>Join</Text>
                </TouchableOpacity>

                <TouchableOpacity onPress={handleSendMessage} style={styles.button}>
                    <Image source={require('@/assets/images/Icons/message_icon.png')} style={styles.image} />
                    <Text style={styles.buttonText}>Message</Text>
                </TouchableOpacity>
            </View>

        </ThemedView>
    );
};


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
        margin: 5,
        borderRadius: '5%',
        width: 85,
        height: 85,
        backgroundColor: '#007AFF',
        padding: 10, // Adjust padding as needed
        alignItems: 'center', // Center the image horizontally
        justifyContent: 'center', // Center the image vertically
    },
    image: {
        filter: 'invert(100%)',
        tintColor: '#fffff',
        color: '#FFFFFF',
        width: 25, // Adjust image width as needed
        height: 25, // Adjust image height as needed
        resizeMode: 'contain', // Or 'cover', 'stretch', etc.
    },
    buttonText: {
        color: '#ffffff',
    },
    containerContentHeader: {
        fontSize: 12,
        color: '#36454F',
    },
    containerContentText: {
        color: '#36454F',
    },
});