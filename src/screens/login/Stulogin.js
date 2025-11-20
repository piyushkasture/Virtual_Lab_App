import {
  Image,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import React, {useState} from 'react';
import Ionicons from 'react-native-vector-icons/Ionicons';
import SimpleLineIcons from 'react-native-vector-icons/SimpleLineIcons';
import {
  Bg_Color,
  Gray,
  Primary_color,
  Secondary_color,
} from '../../utils/color';
import {fonts} from '../../utils/fonts';
import { useNavigation } from '@react-navigation/native';
// import { moderateVerticalScale } from 'react-native-size-matters';

const Stulogin = () => {
  const navigation = useNavigation();
  const [secureEntry, setSecureEntry] = useState(true);

  const handleGoback = () =>{
    navigation.goBack();
  }
  const handleSignup = () =>{
    navigation.navigate('StudentSignup')
  }
  const handleLogin = () =>{
    navigation.navigate('StudentDashboard')
  }
  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.btncircle} onPress={handleGoback}>
        <Ionicons name={'arrow-back-outline'} color={Primary_color} size={30} />
      </TouchableOpacity>
      <View style={styles.textcontainer}>
        <Text style={styles.text1}>Hey,</Text>
        <Text style={styles.text1}>Welcome</Text>
        <Text style={styles.text1}>Back</Text>
      </View>
      {/* Form start */}
      <View style={styles.formContainer}>
        <View style={styles.inputContainer}>
          <Ionicons name={'mail-outline'} size={30} color={Secondary_color} />
          <TextInput
            style={styles.textInput}
            placeholder="Enter your email"
            placeholderTextColor={Secondary_color}
          />
        </View>
        <View style={styles.inputContainer}>
          <SimpleLineIcons name={'lock'} size={30} color={Secondary_color} />
          <TextInput
            style={styles.textInput}
            placeholder="Enter your password"
            placeholderTextColor={Secondary_color}
            secureTextEntry={secureEntry}
          />

          <TouchableOpacity
            onPress={() => {
              setSecureEntry(prev => !prev);
            }}>
            <SimpleLineIcons name={'eye'} size={20} color={Secondary_color} />
          </TouchableOpacity>
        </View>
        <TouchableOpacity>
          <Text style={styles.forgotpassword}>Forgot Password?</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.btnlogin}>
          <Text style={styles.logintext} onPress={handleLogin}>Login</Text>
        </TouchableOpacity>
        <Text style={styles.continuetext}>or continue with</Text>
        <TouchableOpacity style={styles.googleButton}>
          <Image
            source={require('../../images/google.png')}
            style={styles.googleImage}
          />
          <Text style={styles.googleText}>Google</Text>
        </TouchableOpacity>
        <View style={styles.footerText}>
          <Text style={styles.accountText}>Don't have an account?</Text>
          <TouchableOpacity>
          <Text style={styles.signuptext} onPress={handleSignup}>Sign up</Text>
          </TouchableOpacity>
          
        </View>
      </View>
    </View>
  );
};

export default Stulogin;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Bg_Color,
    padding: 25,
    // marginTop:moderateVerticalScale(10)
  },
  btncircle: {
    height: 40,
    width: 40,
    backgroundColor: Gray,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  textcontainer: {
    marginVertical: 20,
  },
  text1: {
    fontSize: 32,
    fontFamily: fonts.SemiBold,
    color: Primary_color,
  },
  formContainer: {
    marginTop: 20,
  },
  inputContainer: {
    borderWidth: 1,
    borderColor: Secondary_color,
    borderRadius: 100,
    paddingHorizontal: 20,
    flexDirection: 'row',
    alignItems: 'center',
    padding: 2,
    marginVertical: 10,
  },
  textInput: {
    flex: 1,
    paddingHorizontal: 13,
    fontFamily: fonts.Light,
  },
  forgotpassword: {
    textAlign: 'right',
    color: Primary_color,
    fontFamily: fonts.SemiBold,
    marginVertical: 10,
  },
  btnlogin: {
    backgroundColor: Primary_color,
    borderRadius: 50,
    marginTop: 10,
  },
  logintext: {
    color: Bg_Color,
    fontSize: 18,
    fontFamily: fonts.SemiBold,
    textAlign: 'center',
    padding: 15,
  },
  continuetext: {
    textAlign: 'center',
    marginVertical: 20,
    fontFamily: fonts.Regular,
    fontSize: 14,
    color: Primary_color,
  },
  googleImage:{
    height:20,
    width:20,

  },
  googleButton:{
    flexDirection:'row',
    borderWidth:2,
    borderColor: Primary_color,
    borderRadius:50,
    justifyContent:'center',
    alignItems:'center',
    padding:12,
    gap:10,
  },
  googleText:{
    fontSize:18,
    fontFamily:fonts.SemiBold,
  },
  footerText:{
    flexDirection:'row',
    justifyContent:'center',
    alignItems:'center',
    marginVertical:20,
    gap:7,
  },
  accountText:{
    color:Primary_color,
    fontFamily:fonts.Regular,

  },
  signuptext:{
    color:Primary_color,
    fontFamily:fonts.Bold,

  }
});
