import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';
import { StyleSheet, Text, GestureResponderEvent, Image, View, TouchableOpacity } from 'react-native';
import { Route } from '../app/models';
import { createRequest, getAttendees, getUserName } from '../app/db-service';
import { useContext, useEffect, useState } from 'react';
import AuthContext from '../app/AuthContext';
import { AttendeeStack } from './ui/AttendeeStack';
import { getDateTimeReadable } from '../app/utils';
import { Link, router } from 'expo-router';
import FormattedDistance from '../components/FormattedDist';
import FormattedPace from './FormattedPace';
import { IconSymbol } from './ui/IconSymbol';
// import { color } from '@rneui/base';

export const RWMListItem: React.FC<{
    routeData: Route;
}> = ({ routeData: { idroutes, routeName, lat, longi, routeDateTime, distance, pace, host_id, distFromUser } }) => {

    const { user } = useContext(AuthContext);

    const [userName, setUserName] = useState('');
    const [attendees, setAttendees] = useState([]);


    const userIdToPass = user?.idusers;

    async function getHostName() {
        const hostDetails = await getUserName(host_id);

        setUserName(hostDetails);
    }

    function requestJoin(route_id: number, sender_id: number): void {
        console.log('request join', route_id);
        createRequest(route_id, sender_id);
    }

    function handleSendMessage(event: GestureResponderEvent): void {
        throw new Error('Function not implemented.');
    }

    const handleProfileNavigation = () => {
        router.push({ pathname: '/profile', params: { userId: userIdToPass } });
    };

    //TODO: replace profilePic with picture from server
    async function getRouteAttendees() {
        const attendees = await getAttendees(idroutes);

        const newAttendees = attendees.map((attendee: { name: any, profilePic: any }) => ({ name: attendee.name, profilePic: require("@/assets/images/avatar.png") }))

        setAttendees(newAttendees);
    }

    useEffect(() => {
        getRouteAttendees();
        getHostName();
    }, [])


    if (!idroutes) {
        return (
            <ThemedText>Loading...</ThemedText>
        )
    }
    else {
        function cancelEvent(): void {
            throw new Error('Function not implemented.');
        }

        return (
            <ThemedView style={{ margin: 5, backgroundColor: '#ffffff', borderRadius: '5%', padding: '5%', boxShadow: 'rgba(0, 0, 0, 0.35) 0px 5px 15px' }}>
                <ThemedText type='subtitle' style={{
                    color: '#36454F'
                }}>{routeName}
                </ThemedText>
                <View style={{ flex: 1, flexDirection: 'row' }}>
                    <Image style={{ height: 25, width: 25, margin: 4 }} source={require("@/assets/images/avatar.png")} />
                    <View style={{ flexDirection: 'column' }}>
                        <View style={{ flexDirection: 'row' }}>
                            <ThemedText style={styles.containerContentHeader} type='defaultSemiBold'>Host: </ThemedText>

                            <Link href={{ pathname: '/(tabs)/profile', params: { userId: host_id } }}>
                                <ThemedText type='link' id='routeHost'>{userName}</ThemedText>
                            </Link>
                        </View>
                        <View style={{ flexDirection: 'row' }}>
                            <ThemedText style={styles.containerContentHeader} type='defaultSemiBold'>Start Time: </ThemedText>
                            <ThemedText style={styles.containerContentText} id='routeDateTime'>{getDateTimeReadable(routeDateTime)}</ThemedText>
                        </View>
                    </View>
                </View>
                <View style={{ flexDirection: 'row', justifyContent: 'space-evenly' }}>
                    <View style={{ flexDirection: 'column' }}>
                        <ThemedText style={styles.containerContentHeader} type='defaultSemiBold'>Distance away:</ThemedText>
                        {distFromUser ?
                            <ThemedText style={styles.containerContentText} id='distanceFromUser'><FormattedDistance distanceInKm={distFromUser} /></ThemedText>
                            :
                            <ThemedText style={styles.containerContentText} id='distanceFromUser'>Unknown</ThemedText>
                        }
                    </View>
                    <View style={{ flexDirection: 'column' }}>
                        <ThemedText style={styles.containerContentHeader} type='defaultSemiBold'>Route Distance:</ThemedText>
                        {/* <ThemedText style={styles.containerContentText} id='routeDistance'>{distance} miles</ThemedText> */}
                        <ThemedText style={styles.containerContentText} id='routeDistance'><FormattedDistance distanceInKm={distance} /></ThemedText>
                    </View>
                    <View style={{ flexDirection: 'column' }}>
                        <ThemedText style={styles.containerContentHeader} type='defaultSemiBold'>Estimated Pace:</ThemedText>
                        <ThemedText style={styles.containerContentText} id='routePace'><FormattedPace paceInSecondsPerKm={pace} /></ThemedText>
                    </View>
                </View>
                <Image style={{ height: 150, width: '100%', flex: 1, justifyContent: 'center' }} source={{ uri: `https://maps.googleapis.com/maps/api/staticmap?size=400x400&center=${lat},${longi}&zoom=12&key=` }} />
                <AttendeeStack key={idroutes} attendees={attendees}></AttendeeStack>
                {user?.idusers != host_id ?
                    <View style={{ flexDirection: 'row' }}>
                        <TouchableOpacity onPress={() => requestJoin(idroutes, user && user.idusers ? user.idusers : -1)} style={styles.button}>
                            <Image source={require('@/assets/images/Icons/group_users_icon.png')} style={styles.image} />
                            <Text style={styles.buttonText}>Join</Text>
                        </TouchableOpacity>

                        <TouchableOpacity onPress={handleSendMessage} style={styles.button}>
                            <Image source={require('@/assets/images/Icons/message_icon.png')} style={styles.image} />
                            <Text style={styles.buttonText}>Message</Text>
                        </TouchableOpacity>
                    </View>
                    : <View style={{ flexDirection: 'row' }}>
                        <TouchableOpacity onPress={() => cancelEvent()} style={styles.button}>
                            <IconSymbol size={28} name="safari" color={color} />
                            <Text style={styles.buttonText}>Cancel Event</Text>
                        </TouchableOpacity>

                        <TouchableOpacity onPress={handleSendMessage} style={styles.button}>
                            <Image source={require('@/assets/images/Icons/message_icon.png')} style={styles.image} />
                            <Text style={styles.buttonText}>Message Attendees</Text>
                        </TouchableOpacity>
                    </View>}
            </ThemedView>
        );
    }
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