import { StyleSheet, Text, View, Dimensions } from 'react-native'
import React, { useEffect } from 'react'
import { fonts } from '../../../utils/fonts'
import UnityView from 'react-native-unity-view'

const Simulation = () => {
  const [unityView, setUnityView] = React.useState(null);

  useEffect(() => {
    // Initialize Unity view when component mounts
    const initUnity = async () => {
      try {
        // You'll need to replace 'ChemistryLab' with your actual Unity project name
        const view = await UnityView.createUnityView('ChemistryLab');
        setUnityView(view);
      } catch (error) {
        console.error('Failed to initialize Unity view:', error);
      }
    };

    initUnity();

    // Cleanup when component unmounts
    return () => {
      if (unityView) {
        unityView.destroy();
      }
    };
  }, []);

  return (
    <View style={styles.container}>
      {unityView ? (
        <UnityView
          style={styles.unityView}
          onUnityMessage={(handler) => {
            console.log('Unity message:', handler);
          }}
        />
      ) : (
        <Text style={styles.loadingText}>Loading Unity view...</Text>
      )}
    </View>
  )
}

export default Simulation

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  unityView: {
    flex: 1,
    width: Dimensions.get('window').width,
    height: Dimensions.get('window').height,
  },
  loadingText: {
    alignSelf: 'center',
    fontFamily: fonts.SemiBold,
    marginTop: '80%',
  }
})