import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'
import { moderateScale, moderateVerticalScale, scale, verticalScale } from 'react-native-size-matters';
import { Bg_Color, Black, Gray } from '../utils/color';
import { fonts } from '../utils/fonts';
import { useNavigation } from '@react-navigation/native';

const GetExperimentInHome = ({item, index, data}) => {
    const navigation= useNavigation();
  return (
      <TouchableOpacity
        style={{
          width: '90%',
          height: verticalScale(200),
          // marginBottom:moderateVerticalScale(10),
          // overflow: 'hidden',
          paddingBottom: moderateVerticalScale(10),
          alignSelf: 'center',
          marginTop: moderateScale(20),
          elevation: 5,
          backgroundColor: Gray,
          borderRadius: moderateScale(8),
          // marginBottom: moderateVerticalScale(5),
          marginBottom:
            data - 1 == index
              ? moderateVerticalScale(100)
              : moderateVerticalScale(5),
        }}
        onPress={() => {
          navigation.navigate('Experiment Details', {item: item});
        }}>
        <Image
          source={{uri: item.bannerImage}}
          style={{width: '100%', height: '60%', borderRadius: moderateScale(8)}}
        />
        <Text
          style={{
            color: Black,
            fontSize: moderateScale(16),
            fontFamily: fonts.SemiBold,
            marginTop: moderateScale(5),
            marginRight: moderateScale(10),
            marginLeft: moderateScale(10),
          }}>
          {item.experimentNo} : {item.title}
        </Text>
        <Text
          style={{
            color: Black,
            fontSize: moderateScale(12),
            fontWeight: '600',
            //   marginTop: moderateScale(0),
            marginRight: moderateScale(10),
            marginLeft: moderateScale(10),
            opacity: 0.8,
          }}
          numberOfLines={3}>
          {item.description}
        </Text>
        {/* <TouchableOpacity
          style={{
            width: scale(30),
            height: scale(30),
            position: 'absolute',
            right: moderateScale(10),
            top: moderateScale(10),
            backgroundColor: Bg_Color,
            borderRadius: scale(15),
            justifyContent: 'center',
            alignItems: 'center',
          }}
          onPress={onClickOption}>
          <Entypo name="dots-three-vertical" size={scale(18)} color={Black} />
        </TouchableOpacity> */}
      </TouchableOpacity>
    );
}

export default GetExperimentInHome

const styles = StyleSheet.create({})