import {
  StyleSheet,
  Switch,
  Text,
  TouchableOpacity,
  View,
  PermissionsAndroid,
  ScrollView,
  Image,
} from 'react-native';
import React, {useState} from 'react';
import {
  moderateScale,
  moderateVerticalScale,
  verticalScale,
} from 'react-native-size-matters';
import Feather from 'react-native-vector-icons/Feather';
import {fonts} from '../../../utils/fonts';
import {Bg_Color, Black} from '../../../utils/color';
import CustomInput from '../../../components/CustomInput';
import BgBotton from '../../../components/BgBotton';
import {launchImageLibrary} from 'react-native-image-picker';
import firestore from '@react-native-firebase/firestore';
import storage from '@react-native-firebase/storage';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {useNavigation, useRoute} from '@react-navigation/native';
import Loader from '../../../components/Loader';
// import {request, PERMISSIONS} from 'react-native-permissions';
// import { ScrollView } from 'react-native-gesture-handler';

const AddDetails = () => {
  const [title, setTitle] = useState('');
  const navigation = useNavigation();
  const [desc, setDesc] = useState('');
  const [videoOrPhoto, setVideoOrPhoto] = useState(null);
  const [loading, SetLoading] = useState(false);
  const route = useRoute();

  const openGallery = async () => {
    const res = await launchImageLibrary({saveToPhotos: true});
    if (!res.didCancel) {
      setVideoOrPhoto(res);
    }
    // console.log(route.params.data.item.experimentId);
  };
  const uploadExperiment = async () => {
    SetLoading(true);
    const name = await AsyncStorage.getItem('userName');
    const email = await AsyncStorage.getItem('userEmail');
    const userid = await AsyncStorage.getItem('userId');
    const reference = storage().ref(videoOrPhoto.assets[0].fileName);
    const pathToFile = videoOrPhoto.assets[0].uri;
    // uploads file
    await reference.putFile(pathToFile);
    const url = await storage()
      .ref(videoOrPhoto.assets[0].fileName)
      .getDownloadURL();
    console.log(route.params.data);
    console.log('upload start');
    await firestore().collection('Experiment_Details').add({
      experimentNo: route.params.data.experimentNo,
      title: route.params.data.title,
      description: desc,
      videoOrPhoto: url,
      userName: name,
      userEmail: email,
      userId: userid,
      experimentId: route.params.data.experimentId,
    });
    console.log('upload successful');
    SetLoading(false);
    navigation.goBack();
  };

  return (
    <ScrollView style={styles.container}>
      <TouchableOpacity
        style={styles.bannerButton}
        onPress={() => {
          openGallery();
        }}>
        {videoOrPhoto != null ? (
          <Image
            source={{uri: videoOrPhoto.assets[0].uri}}
            style={styles.photoCamera}
          />
        ) : (
          <View
            style={{
              width: '100%',
              height: '100%',
              justifyContent: 'center',
              alignItems: 'center',
            }}>
            <Feather name={'plus'} size={25} />
            <Text style={styles.AddText}>Add Video or Photo </Text>
          </View>
        )}
      </TouchableOpacity>
      <CustomInput
        onChangeText={txt => {
          setDesc(txt);
        }}
        multiline={true}
        value={desc}
        placeholder={'Enter Experiment Description'}
      />
      <View style={styles.gap}>
        <BgBotton
          title={'Upload Details'}
          color={Bg_Color}
          onClick={() => {
            uploadExperiment();
          }}
        />
      </View>
      <Loader visible={loading} />
    </ScrollView>
  );
};
export default AddDetails;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  bannerButton: {
    width: '90%',
    height: verticalScale(150),
    borderWidth: 1,
    alignSelf: 'center',
    marginTop: moderateVerticalScale(20),
    borderRadius: moderateScale(10),
    justifyContent: 'center',
    alignItems: 'center',
    borderColor: '#9e9e9e',
  },
  AddText: {
    fontSize: 16,
    fontWeight: '600',
    fontFamily: fonts.Medium,
    marginTop: moderateVerticalScale(10),
    color: Black,
  },
  gap: {
    marginBottom: moderateVerticalScale(110),
  },
  photoCamera: {
    width: '100%',
    height: '100%',
    borderRadius: moderateScale(8),
  },
});
