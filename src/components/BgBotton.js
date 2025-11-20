import {View, Text, TouchableOpacity, StyleSheet} from 'react-native';
import React from 'react';
import {moderateScale, moderateVerticalScale, verticalScale} from 'react-native-size-matters';
import {Bg_Color, Text_Color} from '../utils/color';
import { fonts } from '../utils/fonts';

const BgBotton = ({bg, title, onClick, color}) => {
  return (
    <TouchableOpacity
      style={[styles.btn, {backgroundColor: bg ? bg : Text_Color}]}
      onPress={onClick}>
      <Text style={[styles.title, {color: color ? color : Bg_Color}]}>
        {title}
      </Text>
    </TouchableOpacity>
  );
};

export default BgBotton;

const styles = StyleSheet.create({
  btn: {
    width: '90%',
    height: verticalScale(50),
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf:'center',
    marginTop:moderateVerticalScale(30),
    borderRadius:moderateScale(20),
  },
  title: {
    fontSize: moderateScale(17),
    fontFamily: fonts.SemiBold,
    fontWeight: '600',
  },
});
