import {
  StyleSheet,
  Switch,
  Text,
  TouchableOpacity,
  View,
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
import {launchCamera, launchImageLibrary} from 'react-native-image-picker';
import firestore from '@react-native-firebase/firestore';
import storage from '@react-native-firebase/storage';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {useNavigation} from '@react-navigation/native';
import Loader from '../../../components/Loader';
// import { ScrollView } from 'react-native-gesture-handler';

const AddExperiment = () => {
  const [title, setTitle] = useState('');
  const navigation = useNavigation();
  const [desc, setDesc] = useState('');
  const [expno, setExpno] = useState('');
  // const [isActive, setIsActive] = useState(true);
  const [bannerImage, setBannerImage] = useState(null);
  const [loading, SetLoading] = useState(false);

  const addBanner = async () => {
    const res = await launchImageLibrary({saveToPhotos: true});
    if (!res.didCancel) {
      setBannerImage(res);
    }
  };
  const uploadExperiment = async () => {
    SetLoading(true);
    const name = await AsyncStorage.getItem('userName');
    const email = await AsyncStorage.getItem('userEmail');
    const userid = await AsyncStorage.getItem('userId');
    const reference = storage().ref(bannerImage.assets[0].fileName);
    const pathToFile = bannerImage.assets[0].uri;
    // uploads file
    await reference.putFile(pathToFile);
    const url = await storage()
      .ref(bannerImage.assets[0].fileName)
      .getDownloadURL();
    await firestore().collection('Experiments').add({
      title: title,
      description: desc,
      experimentNo: expno,
      // isActive: isActive,
      bannerImage: url,
      userName: name,
      userEmail: email,
      userId: userid,
    });
    console.log('title')
    SetLoading(false);
    navigation.goBack();
  };

  return (
    <ScrollView style={styles.container}>
      <TouchableOpacity
        style={styles.bannerButton}
        onPress={() => {
          addBanner();
        }}>
        {bannerImage != null ? (
          <Image
            source={{uri: bannerImage.assets[0].uri}}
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
            <Text style={styles.AddText}>Add Experiment Photo </Text>
          </View>
        )}
      </TouchableOpacity>
      <CustomInput
        onChangeText={txt => {
          setExpno(txt);
        }}
        keyboardType={'numeric'}
        value={expno}
        placeholder={'Enter Experiment No.'}
      />
      <CustomInput
        onChangeText={txt => {
          setTitle(txt);
        }}
        placeholder={'Enter Experiment Title'}
        value={title}
      />
      <CustomInput
        onChangeText={txt => {
          setDesc(txt);
        }}
        multiline={true}
        value={desc}
        placeholder={'Enter Experiment Details'}
      />
      {/* <View style={styles.activeView}>
        <Text style={styles.AddText}>Experiment is Active:</Text>
        <Switch
          value={isActive}
          onValueChange={value => {
            setIsActive(value);
          }}
        />
      </View> */}
      <View style={styles.gap}>
        <BgBotton
          title={'Upload Experiment'}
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

export default AddExperiment;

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
  activeView: {
    width: '90%',
    marginTop: moderateVerticalScale(20),
    marginBottom: moderateVerticalScale(10),
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    alignSelf: 'center',
  },
  // gap: {
  //   marginBottom: moderateVerticalScale(10),
  // },
  photoCamera: {
    width: '100%',
    height: '100%',
    borderRadius: moderateScale(8),
  },
});
