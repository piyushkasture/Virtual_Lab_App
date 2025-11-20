import {ActivityIndicator, Modal, Text, View} from 'react-native';
import React from 'react';
import {moderateScale, scale} from 'react-native-size-matters';
import {Bg_Color, Text_Color} from '../utils/color';

const Loader = ({visible}) => {
  return (
    <Modal transparent visible={visible}>
      <View
        style={{
          backgroundColor: 'rgba(0,0,0,.4)',
          flex: 1,
          justifyContent: 'center',
          alignItems: 'center',
        }}>
        <View
          style={{
            width: scale(65),
            height: scale(65),
            backgroundColor: Bg_Color,
            borderRadius: moderateScale(10),
            justifyContent: 'center',
            alignItems: 'center',
          }}>
            <ActivityIndicator size={'large'} color={Text_Color}/>
          </View>
      </View>
    </Modal>
  );
};

export default Loader;
