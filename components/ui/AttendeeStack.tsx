import { Text, View, Image, StyleSheet } from 'react-native';

export const AttendeeStack = () => {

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
        <View style={{ flexDirection: 'row', padding: 15 }}>
            {attendees.map((attendee, index) => {
                if (index < 6) {
                    return (
                        <Image style={[styles.avatar, { left: 15 * index }]} source={attendee.profilePic} />
                    )
                }
                else if (index === 6) {
                    const remainingUsers = attendees.length - 6;
                    return (
                        <View style={styles.avatarRemaining}>
                            <Text style={styles.avatarRemainingText}>+{remainingUsers}</Text>
                        </View>
                    )
                }
            })
            }
        </View>
    )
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