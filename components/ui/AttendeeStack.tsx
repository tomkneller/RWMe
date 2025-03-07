import { Text, View, Image, StyleSheet } from 'react-native';


export const AttendeeStack = (attendeesData: { attendees: any[] }) => {
    if (attendeesData && attendeesData.attendees && attendeesData.attendees.length != 0) {
        return (
            <View style={{ flexDirection: 'row', padding: 15 }}>
                {attendeesData.attendees.map((attendee, index) => {
                    if (index < 6) {
                        return (
                            <Image key={index} style={[styles.avatar, { left: 15 * index }]} source={attendee.profilePic} />
                        )
                    }
                    else if (index === 6) {
                        const remainingUsers = attendeesData.attendees.length - 6;
                        return (
                            <View key={index} style={styles.avatarRemaining}>
                                <Text style={styles.avatarRemainingText}>+{remainingUsers}</Text>
                            </View>
                        )
                    }
                })
                }
            </View>
        )
    }

}

const styles = StyleSheet.create({
    avatar: {
        position: 'absolute',
        zIndex: 1,
        height: 25,
        width: 25,
    },
    avatarRemaining: {
        backgroundColor: 'grey',
        borderRadius: '100%',
        position: 'absolute',
        zIndex: 6,
        left: 75,
        height: 25,
        width: 25,
    },
    avatarRemainingText: {
        textAlign: 'center',
        color: 'white'
    },
});