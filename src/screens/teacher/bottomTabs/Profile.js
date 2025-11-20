import {Image, StyleSheet, Text, View, TouchableOpacity} from 'react-native';
import React, {useEffect, useState} from 'react';
import {moderateScale, moderateVerticalScale} from 'react-native-size-matters';
import {fonts} from '../../../utils/fonts';
import {GoogleSignin} from '@react-native-google-signin/google-signin';
import {Bg_Color, Primary_color} from '../../../utils/color';
import {useIsFocused, useNavigation} from '@react-navigation/native';
import firestore from '@react-native-firebase/firestore';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { WEBCLIENTID } from '../../../utils/webclientid';



const Profile = () => {
  const isFocused = useIsFocused();
  const [userData, setUserData] = useState(null);
  useEffect(() => {
    getData();
  }, [isFocused]);
  const getData = async () => {
    const userID = await AsyncStorage.getItem('userId');
    console.log(userID);
    const userDetails = await firestore().collection('Instructor').doc(userID).get();
    console.log(userDetails.data());
    if(userDetails.data!=null){
      setUserData(userDetails.data());
    }
  };

  const navigation = useNavigation();
   GoogleSignin.configure({
      webClientId: WEBCLIENTID,
    });
  
  const signOut = async () => {
    try {
      // Check if the user is signed in
   
      await GoogleSignin.revokeAccess();
     
      // await GoogleSignin.configure();
      await GoogleSignin.signOut();
      
      // Optional: Update your app's state or navigate to the login screen
      navigation.navigate('ChooseUserType');
    } catch (error) {
      console.error('Sign out error:', error);
    }
  };

  return (
    <View style={styles.container}>
      {userData!=null && <Image source={{uri: userData.userPhoto}} style={styles.userIcon} />}
      {userData!=null && <Text style={[styles.heading, {marginTop: moderateVerticalScale(25)}]}>{userData.userName}</Text>}
      {userData!=null && <Text style={styles.heading}>{userData.userEmail}</Text>}


      {/* <Text style={[styles.heading, {marginTop: moderateVerticalScale(25)}]}>{'Piyush Kasture'}{' '}
      </Text>
      <Text style={styles.heading}>{'piyushkasture120@gmail.com'} </Text>
      <Text style={styles.heading}>{'9607646225'}</Text> */}
      <TouchableOpacity style={styles.signOutButton}>
        <Text style={styles.signOutText} onPress={signOut}>
          Sign Out
        </Text>
      </TouchableOpacity>
    </View>
  );
};

export default Profile;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  userIcon: {
    borderRadius:moderateScale(50),
    width: 80,
    height: 80,
    alignSelf: 'center',
    marginTop: 30,
  },
  heading: {
    fontSize: 20,
    alignSelf: 'center',
    marginTop: moderateVerticalScale(5),
    marginLeft: 20,
    fontFamily: fonts.SemiBold,
  },
  signOutButton: {
    backgroundColor: Primary_color,
    borderRadius: 40,
    marginTop: 40,
    width: '35%',
    alignSelf: 'center',
    // bottom: moderateScale(0),
  },
  signOutText: {
    color: Bg_Color,
    fontSize: 16,
    fontFamily: fonts.SemiBold,
    textAlign: 'center',
    padding: 12,
  },
});
