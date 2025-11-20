import {FlatList, ScrollView, StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import React, {useEffect, useState} from 'react';
import {useIsFocused, useNavigation, useRoute} from '@react-navigation/native';
import firestore from '@react-native-firebase/firestore';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {Bg_Color, Text_Color} from '../../../utils/color';
import {fonts} from '../../../utils/fonts';
import {moderateScale, moderateVerticalScale} from 'react-native-size-matters';
import ExDetailsItem from '../../../components/ListExperiment/ExDetailsItem';
import Modal from 'react-native-modal';

const ExperimentViewStu = () => {
  // console.log(item)
  const route = useRoute();
  const navigation= useNavigation()
  const isFocused = useIsFocused();
  const [expoDetails, setExpoDetails] = useState(null);
  const [expoFetch, setExpoFetch] = useState([]);
  useEffect(() => {
    getExpeDetails();
    getExperimentDetails();
  }, [isFocused]);

  const getExpeDetails = async () => {
    const res = await firestore()
      .collection('Experiments')
      .doc(route.params.item.experimentI)
      .get();

    setExpoDetails(res.data());
    console.log(res.data());
  };
  const getExperimentDetails = async () => {
    const res = await firestore().collection('Experiment_Details').get();
    let temp = [];
    res.docs.forEach(item => {
      if (item.data().experimentId == route.params.item.experimentI) {
        temp.push({experDetailUploadedId: item.id, ...item.data()});
      }
    });
    setExpoFetch(temp);
  };
  const simulation = () => {
    navigation.navigate('Simulation');
  };
  return (
    <View style={styles.container}>
      {expoDetails != null && (
        <Text style={styles.title}>
          {route.params.item.experimentNo}: {route.params.item.title}
        </Text>
      )}
      <ScrollView>
        {expoDetails != null && (
          <Text style={styles.description}>
            {route.params.item.description}
          </Text>
        )}
        <FlatList
          scrollEnabled={false}
          data={expoFetch}
          renderItem={(item, index) => {
            return <ExDetailsItem item={item} index={index} />;
          }}
        />
        <TouchableOpacity style={styles.adddetail} onPress={simulation}>
          <Text
            style={{
              color: Bg_Color,
              fontSize: moderateScale(16),
              fontFamily: fonts.SemiBold,
              textAlign: 'center',
              padding: 10,
            }}>
            Play Simulation
          </Text>
        </TouchableOpacity>
        
      </ScrollView>
    </View>
  );
};

export default ExperimentViewStu;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    marginBottom: moderateVerticalScale(80),
  },
  title: {
    color: Text_Color,
    fontSize: moderateScale(18),
    fontFamily: fonts.SemiBold,
    marginTop: moderateScale(10),
    // marginRight: moderateScale(10),
    marginLeft: moderateScale(20),
  },
  // description: {
  //   color: Text_Color,
  //   fontSize: moderateScale(14),
  //   fontFamily: fonts.Medium,
  //   marginTop: moderateScale(10),
  //   // marginRight: moderateScale(5),
  //   marginLeft: moderateScale(10),
  //   padding: 10,
  // },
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
  adddetail: {
    marginTop: moderateVerticalScale(20),
    width: '50%',
    alignSelf: 'center',
    borderRadius: 8,
    backgroundColor: Text_Color,
  },
});
