import { useContext, useEffect, useState } from "react";
import { Button, TextInput, View, StyleSheet, ActivityIndicator, Alert, Image, ImageBackground } from "react-native";
import AuthContext from '../AuthContext';
import { router, useFocusEffect } from 'expo-router';
import { ThemedText } from "../../components/ThemedText";
// import { CheckBox } from "@rneui/base";
import * as SecureStore from 'expo-secure-store';

const LoginScreen = () => {  // You might receive the navigation prop
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [isLoading, setIsLoading] = useState(false); // For loading indicator
    const { login } = useContext(AuthContext); // Access the login function from the context
    const [checked, setChecked] = useState(true);
    const { user } = useContext(AuthContext);

    const handleLogin = async () => {
        setIsLoading(true); // Show loading indicator

        try {
            const userData = { email, password }; // Prepare user data
            await login(userData, checked); // Call the login function from the context
            router.replace("/(tabs)/profile"); // Navigate after successful login
        } catch (error: any) {
            console.error("Login Error:", error);
            Alert.alert('Error', error.message);
        } finally {
            setIsLoading(false);
        }
    };


    function goToAccountCreate(): void {
        router.push("/(tabs)/createaccount"); // Navigate to account creation instead
    }


    function goToForgottenPassword(): void {
        throw new Error("Function not implemented.");
    }

    const toggleCheckbox = () => {
        setChecked(!checked)
    }

    useFocusEffect(() => {
        if (user) {
            router.replace("/(tabs)/profile"); // Navigate after successful login
        }
    })

    return (
        <View style={styles.container}>
            <ImageBackground
                source={require('@/assets/images/runner.png')}
                resizeMode="cover"
                style={{ flex: 1, justifyContent: "center" }}
            >
                <View style={{ padding: 30 }}>
                    <TextInput
                        style={styles.input}
                        placeholder="Email"
                        onChangeText={setEmail}
                        value={email}
                        autoCapitalize="none"
                    />
                    <TextInput
                        style={styles.input}
                        placeholder="Password"
                        onChangeText={setPassword}
                        value={password}
                        secureTextEntry
                        autoCapitalize="none"
                    />
                    <Button title="Login" onPress={handleLogin} disabled={isLoading} />
                    {/* <CheckBox title="Remember Me" checked={checked} onPress={toggleCheckbox}></CheckBox> */}
                    <ThemedText type='link' onPress={goToForgottenPassword}>Forgotten your password?</ThemedText>
                    <ThemedText type='link' onPress={goToAccountCreate}>Dont have an account yet? create one</ThemedText>
                </View>
                {isLoading && <ActivityIndicator size="small" color="#0000ff" />}
            </ImageBackground>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
    },
    input: {
        height: 40,
        borderColor: 'gray',
        borderWidth: 1,
        backgroundColor: 'white',
        marginBottom: 10,
        paddingHorizontal: 10,
    },
});

export default LoginScreen;