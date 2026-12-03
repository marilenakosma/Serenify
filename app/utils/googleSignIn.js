import { GoogleSignin } from '@react-native-google-signin/google-signin';

export const configureGoogleSignIn = (webClientId) => {
    GoogleSignin.configure({ webClientId });
};

export const getGoogleIdToken = async () => {
    await GoogleSignin.hasPlayServices();
    const userInfo = await GoogleSignin.signIn();
    return userInfo.data?.idToken ?? null;
};

