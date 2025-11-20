import {View, Text, StyleSheet, Image, StatusBar} from 'react-native';
import React, {useEffect} from 'react';
import {Bg_Color, Gray, Text_Color} from '../utils/color';
import {Tag_line} from '../utils/strings';
import {useNavigation} from '@react-navigation/native';
import {moderateScale} from 'react-native-size-matters';
import {fonts} from '../utils/fonts';
import AsyncStorage from '@react-native-async-storage/async-storage';

const Splash = () => {
  const navigation = useNavigation();
  useEffect(() => {
    setTimeout(() => {
      check();
    }, 3000);
  }, []);

  const check = async () => {
    try {
    const user = await AsyncStorage.getItem('userId');
    const userDetails = await firestore().collection('Student').doc('userId').get();
    if (user !== userDetails) {
      navigation.navigate('TeacherDashboard');
      // navigation.navigate('StudentDashboard')
    } else {
      navigation.navigate('StudentDashboard');
    }} catch (error) {
      console.log('Error checking user:', error);
      navigation.navigate('ChooseUserType');
    }
  };
  return (
    <View style={styles.container}>
      <StatusBar backgroundColor={Text_Color} />
      <Image source={require('../images/logo.png')} style={styles.logo} />
      <Text style={styles.firsttext}>{Tag_line}</Text>
    </View>
  );
};

export default Splash;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: Gray,
  },
  logo: {
    width: '45%',
    height: '25%',
  },
  firsttext: {
    color: Text_Color,
    fontFamily: fonts.SemiBold,
    fontWeight: '600',
    fontSize: moderateScale(17),
  },
});
