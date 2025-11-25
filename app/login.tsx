import { useContext, useEffect, useState } from "react";
import { Button, TextInput, View, StyleSheet, ActivityIndicator, Alert, ImageBackground } from "react-native";
import AuthContext from './AuthContext';
import { router } from 'expo-router';
import { ThemedText } from "../components/ThemedText";
// Remove unused SecureStore import

export default function LoginScreen() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const { login, isAuthenticated } = useContext(AuthContext);
    const [checked, setChecked] = useState(true);

    // Redirect to home if already authenticated
    useEffect(() => {
        if (isAuthenticated) {
            router.replace("/(tabs)");
        }
    }, [isAuthenticated]);

    const handleLogin = async () => {
        if (!email || !password) {
            Alert.alert('Error', 'Please enter both email and password');
            return;
        }

        setIsLoading(true);
        try {
            const userData = { email, password };
            await login(userData, checked);
            router.replace("/(tabs)");
        } catch (error: any) {
            console.error("Login Error:", error);
            Alert.alert('Error', error.message);
        } finally {
            setIsLoading(false);
        }
    };

    function goToAccountCreate(): void {
        router.push("/(tabs)/createaccount");
    }

    function goToForgottenPassword(): void {
        Alert.alert('Coming Soon', 'Password reset functionality will be available soon.');
    }

    return (
        <View style={styles.container}>
            <ImageBackground
                source={require('@/assets/images/runner.png')}
                resizeMode="cover"
                style={styles.backgroundImage}
            >
                <View style={styles.formContainer}>
                    <ThemedText type="title" style={styles.title}>Welcome Back</ThemedText>
                    
                    <TextInput
                        style={styles.input}
                        placeholder="Email"
                        onChangeText={setEmail}
                        value={email}
                        autoCapitalize="none"
                        keyboardType="email-address"
                    />
                    <TextInput
                        style={styles.input}
                        placeholder="Password"
                        onChangeText={setPassword}
                        value={password}
                        secureTextEntry
                        autoCapitalize="none"
                    />
                    
                    <View style={styles.buttonContainer}>
                        <Button 
                            title={isLoading ? "Logging in..." : "Login"}
                            onPress={handleLogin}
                            disabled={isLoading}
                        />
                    </View>

                    <View style={styles.linksContainer}>
                        <ThemedText 
                            type='link' 
                            onPress={goToForgottenPassword}
                            style={styles.link}
                        >
                            Forgot password?
                        </ThemedText>
                        <ThemedText 
                            type='link' 
                            onPress={goToAccountCreate}
                            style={styles.link}
                        >
                            Create new account
                        </ThemedText>
                    </View>
                </View>
                {isLoading && (
                    <View style={styles.loadingOverlay}>
                        <ActivityIndicator size="large" color="#0000ff" />
                    </View>
                )}
            </ImageBackground>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    backgroundImage: {
        flex: 1,
        justifyContent: "center",
    },
    formContainer: {
        padding: 30,
        backgroundColor: 'rgba(255, 255, 255, 0.9)',
        margin: 20,
        borderRadius: 10,
    },
    title: {
        fontSize: 24,
        marginBottom: 20,
        textAlign: 'center',
    },
    input: {
        height: 50,
        borderColor: '#ddd',
        borderWidth: 1,
        backgroundColor: 'white',
        marginBottom: 15,
        paddingHorizontal: 15,
        borderRadius: 8,
        fontSize: 16,
    },
    buttonContainer: {
        marginVertical: 15,
    },
    linksContainer: {
        alignItems: 'center',
        gap: 10,
        marginTop: 10,
    },
    link: {
        fontSize: 14,
    },
    loadingOverlay: {
        ...StyleSheet.absoluteFillObject,
        backgroundColor: 'rgba(255, 255, 255, 0.7)',
        justifyContent: 'center',
        alignItems: 'center',
    },
});