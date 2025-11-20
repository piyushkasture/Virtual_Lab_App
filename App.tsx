// import { View, Text } from 'react-native'
import React from 'react'
import MainNavigation from './src/navigation/MainNavigation'
import { GoogleSignin } from '@react-native-google-signin/google-signin';
import { WEBCLIENTID } from './src/utils/webclientid';


const App = () => {
  //  GoogleSignin.configure({
  //         webClientId: WEBCLIENTID, // Replace with your web client ID from Google Cloud Console
  //         offlineAccess: true, // If you need offline access
  //       });
  return (
    <MainNavigation/>
  )
}

export default App