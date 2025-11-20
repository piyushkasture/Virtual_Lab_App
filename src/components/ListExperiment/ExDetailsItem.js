import {Image, ScrollView, StyleSheet, Text, View} from 'react-native';
import React from 'react';
import {moderateVerticalScale} from 'react-native-size-matters';
import {fonts} from '../../utils/fonts';

const ExDetailsItem = ({item}) => {
  console.log(item);

  return (
    <View>
        <Image source={{uri: item.item.videoOrPhoto}} style={styles.image} resizeMode='cover' />
      <View>
        <Text style={styles.description}>{item.item.description}</Text>
      </View>
    </View>
  );
};

export default ExDetailsItem;

const styles = StyleSheet.create({
  image: {
    width: '90%',
    height: 200,
    borderRadius: 8,
    alignSelf: 'center',
    marginTop: moderateVerticalScale(20),
  },
  description: {
    color: 'black',
    fontSize: 16,
    marginTop: moderateVerticalScale(20),
    marginLeft: moderateVerticalScale(10),
    fontFamily: fonts.Medium,
    backgroundColor: 'white',
    marginRight: moderateVerticalScale(10),
    padding: moderateVerticalScale(10),
  },
});
