import { Image, StyleSheet, TextInput, Alert, Text, View, Modal, ScrollView, GestureResponderEvent, ActivityIndicator, Pressable } from 'react-native';
import ParallaxScrollView from '@/components/ParallaxScrollView';
import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';
import React, { useContext, useState } from 'react';
import { UserDetails } from '../models';
import { createUser } from '../db-service';
import { router } from 'expo-router';
import AuthContext from '../AuthContext';
import { terms } from '@/assets/data/terms.json';
import Checkbox from 'expo-checkbox';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { IconSymbol } from '@/components/ui/IconSymbol';

export default function CreateAccount() {
    const [users, setUsers] = useState<UserDetails[]>([]);
    const [newUserName, setNewUserName] = useState('');
    const [newUserEmail, setNewUserEmail] = useState('');
    const [newUserPhone, setNewUserPhone] = useState('');
    const [newUserPassword, setNewUserPassword] = useState('');
    const [newUserVerifyPassword, setNewUserVerifyPassword] = useState('');
    const [validationErrors, setValidationErrors] = useState(['']);
    const [modalVisible, setModalVisible] = useState(false);
    const [acceptTos, setAcceptTos] = useState(false);
    const [isLoading, setIsLoading] = useState(false);

    const { login } = useContext(AuthContext); // Access the login function from the context

    const handleCreateAccount = async () => {
        setIsLoading(true); // Show loading indicator

        const errors: string[] = [];

        if (!newUserName) {
            errors.push("Name is required");
        }
        if (!newUserEmail) {
            errors.push("Email address is required");
        }
        if (!validateEmail(newUserEmail)) {
            errors.push("Please enter a valid Email address");
        }
        if (!newUserPhone) {
            errors.push("Phone No. is required");
        }
        if (!validatePhoneNo(newUserPhone)) {
            errors.push("Please enter a valid UK Phone No.");
        }
        if (!newUserPassword) {
            errors.push("Please enter a password");
        }
        if (!newUserVerifyPassword) {
            errors.push("Please repeat your password");
        }
        if (!verifyPasswordMatch(newUserPassword, newUserVerifyPassword)) {
            errors.push("Passwords should match");
        }

        if (!acceptTos) {
            errors.push("You must accept the ToS to create an account");
        }


        if (errors.length > 0) {
            setValidationErrors(errors)

            const result_string = errors.join("\n");
            console.log(result_string)

            Alert.alert("Theres a problem", result_string)

            return;
        }

        try {

            await createUser(newUserName, newUserEmail, newUserPhone, newUserPassword);

            // Login with email and password after successful registration
            const userData = { 
                email: newUserEmail, 
                password: newUserPassword 
            };

            await login(userData, true); // Call the login function with rememberMe=true
            router.push("/(tabs)/profile"); // Navigate after successful login

        } catch (error: any) {
            console.error("Login Error:", error);
            Alert.alert('Error', error.message);
        } finally {
            setIsLoading(false);
        }
    };

    const validateEmail = (email: string) => {
        //Regex for email validation
        const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return regex.test(email);
    }

    const validatePhoneNo = (phoneNo: string) => {
        //Regex for valid uk phone number
        const regex = /^(\S+)?((((\+44\s?([0–6]|[8–9])\d{3} | \(?0([0–6]|[8–9])\d{3}\)?)\s?\d{3}\s?(\d{2}|\d{3}))|((\+44\s?([0–6]|[8–9])\d{3}|\(?0([0–6]|[8–9])\d{3}\)?)\s?\d{3}\s?(\d{4}|\d{3}))|((\+44\s?([0–6]|[8–9])\d{1}|\(?0([0–6]|[8–9])\d{1}\)?)\s?\d{4}\s?(\d{4}|\d{3}))|((\+44\s?\d{4}|\(?0\d{4}\)?)\s?\d{3}\s?\d{3})|((\+44\s?\d{3}|\(?0\d{3}\)?)\s?\d{3}\s?\d{4})|((\+44\s?\d{2}|\(?0\d{2}\)?)\s?\d{4}\s?\d{4})))$/;
        return regex.test(phoneNo)
    }

    function verifyPasswordMatch(password: string, verificationPassword: string): boolean {

        if (password != verificationPassword) {
            console.log("password doesnt match");
            return false;
        } else {
            console.log("password match");
            return true;
        }
    }

    function goToLogin() {
        router.push("/(tabs)/loginScreen"); // Navigate to login instead
    }

    function openToS() {
        console.log("open Tos");
        setModalVisible(true);
    }

    function handleAcceptToS(event: GestureResponderEvent): void {
        console.log("accept TOS");
        setModalVisible(false);
    }

    function handleDeclineToS(event: GestureResponderEvent): void {
        console.log("Decline TOS");
        setModalVisible(false);

    }

    function setTosStatus(isChecked: boolean) {
        console.log(isChecked);
        setAcceptTos(isChecked);
    }

    const insets = useSafeAreaInsets();
    
    return (
        <ParallaxScrollView
            headerBackgroundColor={{ light: '#A1CEDC', dark: '#1D3D47' }}
            headerImage={
                <Image
                    source={require('@/assets/images/runner.png')}
                    style={styles.reactLogo}
                />
            }>
            <ThemedView style={[styles.container, { paddingTop: insets.top }]}>
                <ThemedView style={styles.titleContainer}>
                    <ThemedText type="title" style={styles.titleText}>Create Account</ThemedText>
                    <ThemedText type="subtitle" style={styles.subtitleText}>Join the running community today</ThemedText>
                </ThemedView>
                
                <ThemedView style={styles.formContainer}>
                    <ThemedView style={styles.inputRow}>
                        <ThemedView style={styles.inputContainer}>
                            <IconSymbol name="person.fill" size={20} color="#666" style={styles.inputIcon} />
                            <TextInput
                                value={newUserName}
                                onChangeText={text => setNewUserName(text)}
                                style={styles.input}
                                placeholder='First Name'
                                placeholderTextColor="#666"
                            />
                        </ThemedView>
                        <ThemedView style={styles.inputContainer}>
                            <TextInput
                                value={newUserName}
                                onChangeText={text => setNewUserName(text)}
                                style={styles.input}
                                placeholder='Surname'
                                placeholderTextColor="#666"
                            />
                        </ThemedView>
                    </ThemedView>

                    <ThemedView style={styles.inputContainer}>
                        <IconSymbol name="envelope.fill" size={20} color="#666" style={styles.inputIcon} />
                        <TextInput
                            keyboardType='email-address'
                            value={newUserEmail}
                            onChangeText={text => setNewUserEmail(text)}
                            style={styles.input}
                            placeholder='Email'
                            placeholderTextColor="#666"
                            autoCapitalize="none"
                        />
                    </ThemedView>

                    <ThemedView style={styles.inputContainer}>
                        <IconSymbol name="phone.fill" size={20} color="#666" style={styles.inputIcon} />
                        <TextInput
                            keyboardType='phone-pad'
                            value={newUserPhone}
                            onChangeText={no => setNewUserPhone(no)}
                            style={styles.input}
                            placeholder='Phone No.'
                            placeholderTextColor="#666"
                            autoComplete='tel'
                        />
                    </ThemedView>

                    <ThemedView style={styles.inputContainer}>
                        <IconSymbol name="lock.fill" size={20} color="#666" style={styles.inputIcon} />
                        <TextInput
                            secureTextEntry
                            value={newUserPassword}
                            onChangeText={password => setNewUserPassword(password)}
                            style={styles.input}
                            placeholder='Password (min 8 characters)'
                            placeholderTextColor="#666"
                        />
                    </ThemedView>

                    <ThemedView style={styles.inputContainer}>
                        <IconSymbol name="lock.fill" size={20} color="#666" style={styles.inputIcon} />
                        <TextInput
                            secureTextEntry
                            value={newUserVerifyPassword}
                            onChangeText={password => setNewUserVerifyPassword(password)}
                            style={styles.input}
                            placeholder='Repeat Password'
                            placeholderTextColor="#666"
                        />
                    </ThemedView>

                    <ThemedView style={styles.tosContainer}>
                        <Checkbox
                            value={acceptTos}
                            onValueChange={setTosStatus}
                            style={styles.checkbox}
                            color={acceptTos ? '#F08700' : undefined}
                        />
                        <ThemedText style={styles.tosText}>I agree to the 
                            <ThemedText type='link' onPress={openToS}> Terms & Conditions</ThemedText>
                        </ThemedText>
                    </ThemedView>

                    <Modal
                        animationType="slide"
                        transparent={true}
                        visible={modalVisible}
                        onRequestClose={() => setModalVisible(false)}>
                        <View style={styles.centeredView}>
                            <View style={styles.modalView}>
                                <ThemedView style={styles.modalHeader}>
                                    <ThemedText type="title" style={styles.modalTitle}>Terms and Conditions</ThemedText>
                                    <Pressable onPress={() => setModalVisible(false)} style={styles.closeButton}>
                                        <IconSymbol name="xmark" size={24} color="#666" />
                                    </Pressable>
                                </ThemedView>
                                <ScrollView style={styles.modalContent}>
                                    <Text style={styles.termsText}>{terms}</Text>
                                </ScrollView>
                                <ThemedView style={styles.modalActions}>
                                    <Pressable 
                                        style={[styles.button, styles.buttonAccept]} 
                                        onPress={handleAcceptToS}>
                                        <ThemedText style={styles.buttonText}>Accept</ThemedText>
                                    </Pressable>
                                    <Pressable 
                                        style={[styles.button, styles.buttonDecline]} 
                                        onPress={handleDeclineToS}>
                                        <ThemedText style={styles.buttonText}>Decline</ThemedText>
                                    </Pressable>
                                </ThemedView>
                            </View>
                        </View>
                    </Modal>

                    <Pressable 
                        style={[styles.button, styles.buttonSignUp]} 
                        onPress={handleCreateAccount}
                        disabled={isLoading}>
                        {isLoading ? (
                            <ActivityIndicator color="white" />
                        ) : (
                            <ThemedText style={styles.buttonText}>Sign Up</ThemedText>
                        )}
                    </Pressable>

                    <ThemedText type='link' style={styles.loginLink} onPress={goToLogin}>
                        Already have an account? Log in
                    </ThemedText>
                </ThemedView>
            </ThemedView>
        </ParallaxScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 20,
    },
    titleContainer: {
        alignItems: 'center',
        marginBottom: 32,
    },
    titleText: {
        fontSize: 28,
        fontWeight: 'bold',
        marginBottom: 8,
    },
    subtitleText: {
        fontSize: 16,
        opacity: 0.7,
    },
    formContainer: {
        gap: 16,
    },
    inputRow: {
        flexDirection: 'row',
        gap: 12,
    },
    inputContainer: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: 'white',
        borderRadius: 12,
        paddingHorizontal: 12,
        paddingVertical: 8,
        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.1,
        shadowRadius: 3,
        elevation: 3,
    },
    inputIcon: {
        marginRight: 8,
    },
    input: {
        flex: 1,
        fontSize: 16,
        padding: 8,
    },
    tosContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
        marginTop: 8,
    },
    checkbox: {
        margin: 8,
        borderRadius: 4,
    },
    tosText: {
        fontSize: 14,
    },
    button: {
        padding: 16,
        borderRadius: 12,
        alignItems: 'center',
        justifyContent: 'center',
        marginTop: 16,
    },
    buttonSignUp: {
        backgroundColor: '#F08700',
        marginTop: 24,
    },
    buttonAccept: {
        backgroundColor: '#F08700',
        flex: 1,
        marginRight: 8,
    },
    buttonDecline: {
        backgroundColor: '#666',
        flex: 1,
        marginLeft: 8,
    },
    buttonText: {
        color: 'white',
        fontSize: 16,
        fontWeight: '600',
    },
    loginLink: {
        marginTop: 16,
        textAlign: 'center',
    },
    reactLogo: {
        height: '100%',
        width: '100%',
        bottom: 0,
        left: 0,
        position: 'absolute',
        opacity: 0.8,
    },
    centeredView: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: 'rgba(0,0,0,0.5)',
    },
    modalView: {
        backgroundColor: 'white',
        borderRadius: 20,
        padding: 20,
        width: '90%',
        maxHeight: '80%',
        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.25,
        shadowRadius: 4,
        elevation: 5,
    },
    modalHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 16,
        paddingBottom: 16,
        borderBottomWidth: 1,
        borderBottomColor: '#eee',
    },
    modalTitle: {
        fontSize: 20,
        fontWeight: 'bold',
    },
    closeButton: {
        padding: 8,
    },
    modalContent: {
        flex: 1,
        marginBottom: 16,
    },
    termsText: {
        fontSize: 14,
        lineHeight: 20,
        color: '#333',
    },
    modalActions: {
        flexDirection: 'row',
        gap: 16,
        marginTop: 16,
        paddingTop: 16,
        borderTopWidth: 1,
        borderTopColor: '#eee',
    },
});
