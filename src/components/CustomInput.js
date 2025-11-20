import {StyleSheet, Text, View} from 'react-native';
import React, {useState} from 'react';
import {moderateScale, moderateVerticalScale, verticalScale} from 'react-native-size-matters';
import {TextInput} from 'react-native-gesture-handler';
import {Text_Color } from '../utils/color';

const CustomInput = ({keyboardType,numberOfLines, onChangeText, placeholder, value, multiline}) => {
  const [isFocused, setIsfocused] = useState(false);
  return (
    <View
      style={{
        width: '90%',
        height:multiline ? verticalScale(100): verticalScale(50),
        borderWidth: 1,
        alignSelf: 'center',
        marginTop: moderateVerticalScale(15),
        borderRadius: moderateVerticalScale(8),
        borderColor: isFocused ? Text_Color: '#9e9e9e',
        paddingLeft:moderateScale(10),
        paddingRight:moderateScale(10)
      }}>
      <TextInput
        onBlur={() => setIsfocused(false)}
        onSubmitEditing={() => setIsfocused(false)}
        value={value}
        placeholder={placeholder ? placeholder: ''}
        onFocus={() => setIsfocused(true)}
        onChangeText={onChangeText}
        keyboardType= {keyboardType ? keyboardType: 'default'}
        numberOfLines={numberOfLines}
        multiline={multiline ? multiline: false}
        style={{
          flex: 1,
          color: Text_Color,
          fontSize: moderateScale(14),
          fontFamily: 'Poppins-Regular',
          textAlignVertical: multiline ? 'top' : 'center',
        }}
        placeholderTextColor={'#9e9e9e'}
      />
    </View>
  );
};

export default CustomInput;

const styles = StyleSheet.create({});
