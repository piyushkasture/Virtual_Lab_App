import {
  Image,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import React, {useEffect, useState} from 'react';
import Ionicons from 'react-native-vector-icons/Ionicons';
import SimpleLineIcons from 'react-native-vector-icons/SimpleLineIcons';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import {
  Bg_Color,
  Gray,
  Primary_color,
  Secondary_color,
} from '../../utils/color';
import {
  getAuth,
  createUserWithEmailAndPassword,
  GoogleAuthProvider,
  signInWithCredential,
} from 'firebase/auth';
import {GoogleSignin} from '@react-native-google-signin/google-signin';
import {fonts} from '../../utils/fonts';
import {useNavigation} from '@react-navigation/native';

import firestore, {doc, setDoc} from '@react-native-firebase/firestore';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {app, auth, db} from '../../utils/firebaseConfig';
import {WEBCLIENTID} from '../../utils/webclientid';
// import { moderateVerticalScale } from 'react-native-size-matters';

const StuSignup = () => {
  const navigation = useNavigation();
  const [secureEntry, setSecureEntry] = useState(true);
  const [email, setEmail] = useState('');
  const [passwrd, setPasswrd] = useState('');
  // const [teachname, setTeachName] = useState('');
  // const [teachNo, setTeachNo] = useState('');
  // const [secretKey, setSecretKey] = useState('');

  useEffect(() => {
    async function init() {
      const has = await GoogleSignin.hasPlayServices();
      if (has) {
        GoogleSignin.configure({
          offlineAccess: true,
          webClientId: WEBCLIENTID,
        });
      }
    }
    init();
  }, []);

  const handleGoback = () => {
    navigation.navigate('ChooseUserType');
  };
  const handleLogin = () => {
    navigation.navigate('StudentLogin');
  };

  const StudentHandleLogin = () => {
    // const auth = getAuth();
    createUserWithEmailAndPassword(auth, email, passwrd)
      .then(() => {
        Alert.alert('Student account created');
        navigation.navigate('StudentDashboard');
      })
      .catch(error => {
        if (error.code === 'auth/email-already-in-use') {
          Alert.alert('Email address is already exist! Please login');
        }
        if (error.code === 'auth/invalid-email') {
          Alert.alert('Email address is invalid!');
        }
        // Alert.alert(`${error}`);
      });
  };
  const onGoogleSignIn = async () => {
    try {
      await GoogleSignin.hasPlayServices({showPlayServicesUpdateDialog: true});
      // Obtain the user's ID token
      const data = await GoogleSignin.signIn();
      storeData(data);
      console.log(data.data.user);
      if (data?.data.idToken) {
        // Store the user data in Firestore
      } else {
        console.error('Invalid data structure from Google sign-in');
      }
      // create a new firebase credential with the token
      const googleCredential = GoogleAuthProvider.credential(
        data?.data.idToken,
      );

      // console.log('credential: ', googleCredential);
      // login with credential
      const auth = getAuth(app);
      await signInWithCredential(auth, googleCredential);

      //  Handle the linked account as needed in your app
      return navigation.navigate('StudentDashboard');
    } catch (e) {
      console.log('e: ', e);
    }
  };
  const storeData = async data => {
    try {
      await firestore().collection('Student').doc(data.data.user.id).set({
        userName: data.data.user.name,
        userEmail: data.data.user.email,
        userId: data.data.user.id,
        userPhoto: data.data.user.photo,
      });
      await AsyncStorage.setItem('userName', data.data.user.name);
      await AsyncStorage.setItem('userEmail', data.data.user.email);
      await AsyncStorage.setItem('userId', data.data.user.id);
      console.log('Data stored in Firestore');
    } catch (error) {
      console.error('Error storing data:', error);
      // Return the error if any operation fails
      return error;
    }
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.btncircle} onPress={handleGoback}>
        <Ionicons name={'arrow-back-outline'} color={Primary_color} size={30} />
      </TouchableOpacity>
      <View style={styles.textcontainer}>
        <Text style={styles.text1}>Let's get</Text>
        <Text style={styles.text1}>started</Text>
      </View>
      {/* Form start */}
      <View style={styles.formContainer}>
        <View style={styles.inputContainer}>
          <FontAwesome name={'user-o'} size={30} color={Secondary_color} />
          <TextInput
            style={styles.textInput}
            placeholder="Enter your name"
            placeholderTextColor={Secondary_color}
          />
        </View>
        <View style={styles.inputContainer}>
          <Ionicons name={'mail-outline'} size={30} color={Secondary_color} />
          <TextInput
            style={styles.textInput}
            placeholder="Enter your email"
            placeholderTextColor={Secondary_color}
            value={email}
            onChangeText={value => setEmail(value)}
          />
        </View>
        <View style={styles.inputContainer}>
          <SimpleLineIcons
            name={'screen-smartphone'}
            size={30}
            color={Secondary_color}
          />
          <TextInput
            style={styles.textInput}
            placeholder="Enter your phone no"
            placeholderTextColor={Secondary_color}
            keyboardType="number-pad"
          />
        </View>
        <View style={styles.inputContainer}>
          <SimpleLineIcons name={'lock'} size={30} color={Secondary_color} />
          <TextInput
            style={styles.textInput}
            placeholder="Create your password"
            placeholderTextColor={Secondary_color}
            secureTextEntry={secureEntry}
            value={passwrd}
            onChangeText={value => setPasswrd(value)}
          />

          <TouchableOpacity
            onPress={() => {
              setSecureEntry(prev => !prev);
            }}>
            <SimpleLineIcons name={'eye'} size={20} color={Secondary_color} />
          </TouchableOpacity>
        </View>
        {/* <TouchableOpacity>
          <Text style={styles.forgotpassword}>Forgot Password?</Text>
        </TouchableOpacity> */}
        <TouchableOpacity style={styles.btnlogin} onPress={StudentHandleLogin}>
          <Text style={styles.logintext}>Sign up</Text>
        </TouchableOpacity>
        <Text style={styles.continuetext}>or continue with</Text>
        <TouchableOpacity
          style={styles.googleButton}
          onPress={onGoogleSignIn}
          onClick={() => {
            storeData();
          }}>
          <Image
            source={require('../../images/google.png')}
            style={styles.googleImage}
          />
          <Text style={styles.googleText}>Google</Text>
        </TouchableOpacity>
        <View style={styles.footerText}>
          <Text style={styles.accountText}>Already have an account!</Text>
          <TouchableOpacity>
            <Text style={styles.signuptext} onPress={handleLogin}>
              Login
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

export default StuSignup;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Bg_Color,
    padding: 25,
    // marginTop:moderateVerticalScale(10)
  },
  btncircle: {
    height: 40,
    width: 40,
    backgroundColor: Gray,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  textcontainer: {
    marginVertical: 20,
  },
  text1: {
    fontSize: 32,
    fontFamily: fonts.SemiBold,
    color: Primary_color,
  },
  formContainer: {
    marginTop: 2,
  },
  inputContainer: {
    borderWidth: 1,
    borderColor: Secondary_color,
    borderRadius: 100,
    paddingHorizontal: 20,
    flexDirection: 'row',
    alignItems: 'center',
    padding: 2,
    marginVertical: 10,
  },
  textInput: {
    flex: 1,
    paddingHorizontal: 13,
    fontFamily: fonts.Light,
  },
  //   forgotpassword: {
  //     textAlign: 'right',
  //     color: Primary_color,
  //     fontFamily: fonts.SemiBold,
  //     marginVertical: 10,
  //   },
  btnlogin: {
    backgroundColor: Primary_color,
    borderRadius: 50,
    marginTop: 10,
  },
  logintext: {
    color: Bg_Color,
    fontSize: 18,
    fontFamily: fonts.SemiBold,
    textAlign: 'center',
    padding: 15,
  },
  continuetext: {
    textAlign: 'center',
    marginVertical: 20,
    fontFamily: fonts.Regular,
    fontSize: 14,
    color: Primary_color,
  },
  googleImage: {
    height: 20,
    width: 20,
  },
  googleButton: {
    flexDirection: 'row',
    borderWidth: 2,
    borderColor: Primary_color,
    borderRadius: 50,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 12,
    gap: 10,
  },
  googleText: {
    fontSize: 18,
    fontFamily: fonts.SemiBold,
    // padding:15,
  },
  footerText: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginVertical: 20,
    gap: 7,
  },
  accountText: {
    color: Primary_color,
    fontFamily: fonts.Regular,
  },
  signuptext: {
    color: Primary_color,
    fontFamily: fonts.Bold,
  },
});
