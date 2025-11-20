import {FlatList, StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import React from 'react';
import {
  Bg_Color,
  Black,
  Button_Color,
  Gray,
  Primary_color,
  Secondary_color,
  Text_Color,
} from '../../../utils/color';
import {moderateScale, scale, verticalScale} from 'react-native-size-matters';
import Octicons from 'react-native-vector-icons/Octicons';
import FontAwesome5 from 'react-native-vector-icons/FontAwesome5'
import {useNavigation} from '@react-navigation/native';
import {fonts} from '../../../utils/fonts';
import HistoryItems from '../../../components/HistoryItems/HistoryItems';
// import { fonts } from '../../../utils/fonts';

const Experiment = () => {
  const navigation = useNavigation();
  const handleAddButton = () => {
    navigation.navigate('Add Experiments');
  };
  return (
    <View style={styles.container}>
      <View style={styles.gridView}>
        <View style={styles.gridCard}>
          <Text style={styles.heading}>{'Total Student'}</Text>
          <Text style={styles.title}>{'50'}</Text>
        </View>
        <View style={styles.gridCard}>
          <Text style={styles.heading}>{'Solve'}</Text>
          <Text style={styles.title}>{'20'}</Text>
        </View>
      </View>
     
      <Text style={[styles.heading, {marginLeft: moderateScale(20), marginTop:moderateScale(10)}]}>
      <FontAwesome5 style={styles.historyIcon} name='history' size={21}/> {'History'}
      </Text>
      <FlatList data={[1,1,1,1,1]} renderItem={()=>{
        return <HistoryItems/>
      }}/>
      <TouchableOpacity style={styles.addButton} onPress={handleAddButton}>
        <Octicons
          style={styles.addIcon}
          name={'plus'}
          color={Bg_Color}
          size={25}
        />
        <Text style={styles.addText}>Add New Experiment</Text>
      </TouchableOpacity>
    </View>
  );
};

export default Experiment;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Gray,
  },
  addButton: {
    height: verticalScale(50),
    justifyContent: 'center',
    alignItems: 'center',
    position: 'absolute',
    bottom: moderateScale(20),
    right: moderateScale(20),
    backgroundColor: Button_Color,
    borderRadius: 30,
    flexDirection: 'row',
    paddingLeft: 18,
    paddingRight: 18,
  },
  addIcon: {
    tintColor: Bg_Color,
  },
  addText: {
    color: Bg_Color,
    fontSize: 16,
    fontWeight: '600',
    marginLeft: 10,
    // fontFamily: fonts.Medium,
  },
  gridView: {
    width: '90%',
    height: verticalScale(100),
    justifyContent: 'space-between',
    alignSelf: 'center',
    flexDirection: 'row',
    marginTop: moderateScale(20),
  },
  gridCard: {
    width: '45%',
    height: '100%',
    elevation: 5,
    backgroundColor: Bg_Color,
    borderRadius: moderateScale(10),
    justifyContent: 'center',
    alignItems: 'center',
  },
  heading: {
    fontSize: moderateScale(20),
    fontWeight: '600',
    color: Text_Color,
    // fontFamily:fonts.Medium,
  },
  title: {
    fontSize: moderateScale(16),
    fontWeight: '500',
    color: Text_Color,
    marginTop: moderateScale(10),
  },
});
