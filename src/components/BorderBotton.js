import {View, Text, TouchableOpacity, StyleSheet} from 'react-native';
import React from 'react';
import {moderateScale, moderateVerticalScale, verticalScale} from 'react-native-size-matters';
import {Bg_Color, Text_Color} from '../utils/color';
import { fonts } from '../utils/fonts';
// import { useNavigation } from '@react-navigation/native';

const BorderBotton = ({bg, title, onClick, color}) => {
    
  return (
    <TouchableOpacity
      style={[styles.btn, {borderColor: bg ? bg : color}]}
      onPress={onClick}>
      <Text style={[styles.title, {color: color ? color : Text_Color}]}>
        {title}
      </Text>
    </TouchableOpacity>
  );
};

export default BorderBotton;

const styles = StyleSheet.create({
  btn: {
    width: '90%',
    height: verticalScale(50),
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf:'center',
    marginTop:moderateVerticalScale(30),
    borderRadius:moderateScale(20),
    borderWidth:2,
    backgroundColor:'white'
  },
  title: {
    fontSize: moderateScale(17),
    fontWeight: '600',
    fontFamily: fonts.SemiBold,
  },
});
