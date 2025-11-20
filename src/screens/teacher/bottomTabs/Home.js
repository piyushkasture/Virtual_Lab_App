import {FlatList, StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import React, {useEffect, useState} from 'react';
import ExperimentItems from '../../../components/ListExperiment/ExperimentItems';
import {useIsFocused, useNavigation} from '@react-navigation/native';
import firestore from '@react-native-firebase/firestore';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Modal from 'react-native-modal';
import {moderateScale, scale, verticalScale} from 'react-native-size-matters';
import {
  Bg_Color,
  Black,
  Gray,
  Light_Gray,
  Text_Color,
} from '../../../utils/color';
import {fonts} from '../../../utils/fonts';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import Entypo from 'react-native-vector-icons/Entypo';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import Loader from '../../../components/Loader';
// import {Gray, Button_Color, Bg_Color, Primary_color} from '../../../utils/color';
// import Octicons from 'react-native-vector-icons/Octicons';
// import {moderateScale, verticalScale} from 'react-native-size-matters';

const Home = () => {
  const navigation = useNavigation();
  const [experi, setExperi] = useState([]);
  const isFocused = useIsFocused();
  const [showOption, setShowOption] = useState(false);
  const [selectedItem, setSelectedItem] = useState(null);
  const [showDeleteModal, setDeleteModal] = useState(false);
  const [loading, setLoading] = useState(false);
  useEffect(() => {
    getExperiments();
  }, [isFocused]);

  const getExperiments = async () => {
    const userID = await AsyncStorage.getItem('userId');
    const data = await firestore().collection('Experiments').get();
    console.log(data.docs);
    let temp = [];
    data.docs.forEach(item => {
      temp.push({experimentId: item.id, ...item.data()});
    });
    setExperi(temp);
  };
  const deleteExperiment = async () => {
    setLoading(true);
    setDeleteModal(false);
    console.log(selectedItem);
    await firestore()
      .collection('Experiments')
      .doc(selectedItem.experimentId)
      .delete();

    setLoading(false);
    getExperiments();
  };
  return (
    <View style={styles.container}>
      <FlatList
        data={experi}
        renderItem={({item, index}) => {
          return (
            <ExperimentItems
              item={item}
              index={index}
              data={[1, 1, 1, 1, 1, 1]}
              onClickOption={() => {
                setSelectedItem(item);
                setShowOption(!showOption);
              }}
            />
          );
        }}
      />
      <Modal
        isVisible={showOption}
        onBackButtonPress={() => setShowOption(false)}
        onBackdropPress={() => setShowOption(false)}
        animationIn={'fadeInUp'}
        animationInTiming={500}
        animationOut={'slideOutDown'}
        animationOutTiming={500}
        backdropOpacity={0.3}
        style={{margin: 0}}>
        <View style={styles.bottomSheet}>
          <View style={styles.header}>
            <Text style={styles.headerTitle}>Select Option</Text>
            <TouchableOpacity
              onPress={() => {
                setShowOption(false);
                setSelectedItem(null);
              }}>
              <FontAwesome name={'close'} size={25} />
            </TouchableOpacity>
          </View>
          <TouchableOpacity
            style={styles.optionItem}
            onPress={() => {
              setShowOption(false);
              setDeleteModal(true);
            }}>
            <MaterialCommunityIcons name={'delete'} size={23} />
            <Text style={styles.deleteTitle}>Delete Experiment</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.optionItem}
            onPress={() => {
              setShowOption(false);
              navigation.navigate('Edit Experiment', {data: selectedItem});
            }}>
            <Entypo name={'edit'} size={23} />
            <Text style={styles.deleteTitle}>Edit Experiment</Text>
          </TouchableOpacity>
        </View>
      </Modal>
      <Modal
        isVisible={showDeleteModal}
        onBackButtonPress={() => setDeleteModal(false)}
        onBackdropPress={() => setDeleteModal(false)}
        backdropOpacity={0.3}
        animationIn={'fadeInUp'}
        animationInTiming={500}
        animationOut={'slideOutDown'}
        animationOutTiming={500}>
        <View style={styles.confirmModal}>
          <Text style={styles.deleteText}>
            Do you want to delete this experiment?
          </Text>
          <View style={styles.bottomView}>
            <TouchableOpacity
              style={styles.cancelBtn}
              onPress={() => {
                setDeleteModal(false);
              }}>
              <Text style={styles.cancelText}>Cancel</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.cancelBtn, {backgroundColor: 'red'}]}
              onPress={() => {
                deleteExperiment();
              }}>
              <Text style={styles.cancelText}>Yes, Delete</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
      <Loader visible={loading} />
    </View>
  );
};

export default Home;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    // backgroundColor: Bg_Color,
    // padding: 25,
    // marginTop:moderateVerticalScale(10)
  },
  bottomSheet: {
    width: '90%',
    // height: verticalScale(200),
    backgroundColor: Bg_Color,
    // position: 'absolute',
    // bottom: 0,
    // borderTopLeftRadius: moderateScale(20),
    // borderTopRightRadius: moderateScale(20),
    padding: moderateScale(10),
    // justifyContent: 'center',
    alignSelf: 'center',
    // elevation: 5,
    borderRadius: moderateScale(20),
  },
  header: {
    width: '90%',
    alignSelf: 'center',
    justifyContent: 'space-between',
    flexDirection: 'row',
    marginTop: moderateScale(15),
  },
  headerTitle: {
    fontSize: 18,
    color: Black,
    fontFamily: fonts.SemiBold,
  },
  optionItem: {
    width: '90%',
    height: verticalScale(40),
    alignItems: 'center',
    flexDirection: 'row',
    alignSelf: 'center',
    marginTop: moderateScale(10),
  },
  deleteTitle: {
    fontSize: 16,
    fontFamily: fonts.Medium,
    color: Black,
    marginLeft: moderateScale(10),
  },
  confirmModal: {
    width: '100%',
    paddingBottom: moderateScale(15),
    backgroundColor: Bg_Color,
    alignSelf: 'center',
    borderRadius: 10,
  },
  deleteText: {
    fontSize: 18,
    color: Black,
    fontFamily: fonts.SemiBold,
    marginTop: moderateScale(20),
    alignSelf: 'center',
    width: '90%',
    textAlign: 'center',
  },
  bottomView: {
    width: '90%',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    alignSelf: 'center',
    marginTop: moderateScale(30),
  },
  cancelBtn: {
    width: '40%',
    height: verticalScale(40),
    backgroundColor: Light_Gray,
    borderRadius: moderateScale(8),
    justifyContent: 'center',
    alignItems: 'center',
  },
  cancelText: {
    color: Bg_Color,
    fontFamily: fonts.SemiBold,
  },
});
