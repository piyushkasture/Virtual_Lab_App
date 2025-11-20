import {FlatList, StyleSheet, Text, View} from 'react-native';
import React, {useEffect, useState} from 'react';
import firestore from '@react-native-firebase/firestore';
import {useNavigation} from '@react-navigation/native';
import GetExperimentInHome from '../../../components/GetExperimentInHome';

const Home = () => {
  const navigation = useNavigation();
  const [getExpo, setGetExpo] = useState([]);
  useEffect(() => {
    getExperiment();
  }, []);
  const getExperiment = async () => {
    const res = await firestore().collection('Experiments').get();
    console.log(res.docs);
    let temp = [];
    res.docs.forEach(item => {
      temp.push({experimentI: item.id, ...item.data()});
    });
    setGetExpo(temp)
  };
  return (
    <View style={styles.container}>
      <FlatList data={getExpo} renderItem={({item,index})=>{
        return <GetExperimentInHome item={item} index={index}/>
      }}/>
    </View>
  );
};

export default Home;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
