import {View, Text, StyleSheet, Image} from 'react-native';
import React from 'react';
import {Bg_Color} from '../utils/color';
import {Select_User, Student_title, Teacher_title} from '../utils/strings';
import {moderateScale, moderateVerticalScale} from 'react-native-size-matters';
import BgBotton from '../components/BgBotton';
import BorderBotton from '../components/BorderBotton';
import { fonts } from '../utils/fonts';
import { useNavigation } from '@react-navigation/native';

const ChooseUserType = () => {
   const navigation= useNavigation();

  return (
    <View style={styles.container}>
      <Image
        source={require('../images/man.png')}
        style={styles.firstimage}
      />
      <Text style={styles.heading}>{Select_User}</Text>
      <BgBotton title={Teacher_title}onClick={()=>{
        navigation.navigate('TeacherLogin')
      }} />
      <BorderBotton title={Student_title} onClick={()=>{
        navigation.navigate('StudentLogin')
      }}/>
    </View>
  );
};

export default ChooseUserType;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Bg_Color,
  },
  firstimage: {
    alignSelf:'center',
    marginTop: moderateVerticalScale(60),
    width: 231,
    height: 250,
  },
  heading: {
    fontSize: moderateScale(19),
    color: 'black',
    alignSelf: 'center',
    fontFamily: fonts.SemiBold,
    fontWeight: '500',
    marginTop: moderateVerticalScale(40),
  },
});
