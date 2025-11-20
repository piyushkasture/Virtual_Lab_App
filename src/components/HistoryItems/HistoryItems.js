import {StyleSheet, Text, View} from 'react-native';
import React from 'react';
import {moderateScale, verticalScale} from 'react-native-size-matters';
import {Bg_Color, Black} from '../../utils/color';

const HistoryItems = () => {
  return (
    <View style={styles.container}>
      <Text
        style={{fontSize: moderateScale(16), fontWeight: '600', color: Black}}>
        Experiment No: 01
      </Text>
      <Text
        style={{fontSize: moderateScale(14), fontWeight: '500', color: Black}}>
        Experiment Name: Acid Base Reaction
      </Text>
      <Text
        style={{
          fontSize: moderateScale(16),
          marginTop: moderateScale(10),
          fontWeight: '600',
          color: Black,
        }}>
        Solve By:
      </Text>
      <Text
        style={{fontSize: moderateScale(14), fontWeight: '500', color: Black}}>
        Name: Piyush Kasture
      </Text>
      <Text
        style={{fontSize: moderateScale(14), fontWeight: '500', color: Black}}>
        Phone No: 9645625463
      </Text>
      <Text
        style={{fontSize: moderateScale(14), fontWeight: '500', color: Black}}>
        Date: 21 March 2025
      </Text>
    </View>
  );
};

export default HistoryItems;

const styles = StyleSheet.create({
  container: {
    width: '90%',
    // height: verticalScale(135),
    backgroundColor: Bg_Color,
    alignSelf: 'center',
    marginTop: moderateScale(20),
    borderRadius: moderateScale(10),
    padding: moderateScale(10),
  },
});
