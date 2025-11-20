import {
  Button,
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import React, {useEffect, useState} from 'react';
import {useIsFocused, useNavigation, useRoute} from '@react-navigation/native';
import {moderateScale, moderateVerticalScale} from 'react-native-size-matters';
import {Bg_Color, Black, Text_Color} from '../../../utils/color';
import {fonts} from '../../../utils/fonts';
import firestore from '@react-native-firebase/firestore';
import { FlatList, ScrollView } from 'react-native-gesture-handler';
import ExDetailsItem from '../../../components/ListExperiment/ExDetailsItem';

const ExperimentView = () => {
  const route = useRoute();
  const navigation = useNavigation();
  const isFocused = useIsFocused();
  const [experDetails, setExperDetails] = useState([]);
 
  useEffect(() => {
    getExperimentDetails();
  },[isFocused] );

  const getExperimentDetails = async () => {
    const res = await firestore().collection('Experiment_Details').get();
    let temp = [];
    res.docs.forEach(item => {
      if (item.data().experimentId == route.params.item.experimentId) {
        temp.push({experDetailUploadedId: item.id, ...item.data()});
      }
    });
    setExperDetails(temp);
  };
  const fillDetails = () => {
    navigation.navigate('Add Details', {data: route.params.item});
  };
  return (<ScrollView>
    <View style={styles.container}>
      {/* <Image
        source={{uri: route.params.item.item.bannerImage}}
        style={styles.bannerImg}
      /> */}
      <Text style={styles.title}>
        {route.params.item.experimentNo}: {route.params.item.title}
      </Text>
      <Text style={styles.description}>
        {route.params.item.description}
      </Text>
      <TouchableOpacity style={styles.adddetail} onPress={fillDetails}>
        <Text
          style={{
            color: Bg_Color,
            fontSize: moderateScale(16),
            fontFamily: fonts.SemiBold,
            textAlign: 'center',
            padding: 10,
          }}>
          Add Details
        </Text>
      </TouchableOpacity>
      
      <FlatList scrollEnabled={false} data={experDetails} renderItem={(item, index)=>{
        return <ExDetailsItem item={item} index={index}/>
      }}/>
      
      
    </View>
    </ScrollView>
  
  );
};

export default ExperimentView;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    marginBottom: moderateVerticalScale(80),
  },
  // bannerImg: {
  //   width: '90%',
  //   height: moderateVerticalScale(200),
  //   borderRadius: 8,
  //   alignSelf: 'center',
  //   marginTop: moderateVerticalScale(20),
  // },
  title: {
    color: Text_Color,
    fontSize: moderateScale(18),
    fontFamily: fonts.SemiBold,
    marginTop: moderateScale(10),
    // marginRight: moderateScale(10),
    marginLeft: moderateScale(20),
  },
  description: {
    color: Text_Color,
    fontSize: moderateScale(14),
    fontFamily: fonts.Medium,
    marginTop: moderateScale(10),
    // marginRight: moderateScale(5),
    marginLeft: moderateScale(10),
    // padding: 10,
  },
  adddetail: {
    marginTop: moderateVerticalScale(20),
    width: '50%',
    alignSelf: 'center',
    borderRadius: 8,
    backgroundColor: Text_Color,
  },
});
