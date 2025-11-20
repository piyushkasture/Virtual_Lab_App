import {StyleSheet, Text, View} from 'react-native';
import React from 'react';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import Home from './bottomTabs/Home';
// import Experiment from './bottomTabs/Experiment';
import Profile from './bottomTabs/Profile';
import SimpleLineIcons from 'react-native-vector-icons/SimpleLineIcons';
import Ionicons from 'react-native-vector-icons/Ionicons';
import Feather from 'react-native-vector-icons/Feather';
import Entypo from 'react-native-vector-icons/Entypo';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import FontAwesome5 from 'react-native-vector-icons/FontAwesome5';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';

import {Black, Gray, Primary_color} from '../../utils/color';
import Search from './bottomTabs/History';
import Quiz from './bottomTabs/Quiz';

const Bottom = createBottomTabNavigator();
const HomeScreenStu = () => {
  return (
    <Bottom.Navigator screenOptions={{tabBarStyle: {height: 60}}}>
      <Bottom.Screen
        options={{
          tabBarIcon: ({focused}) => {
            return focused ? (
              <Entypo
                name={'home'}
                size={30}
              />
            ) : (
              <SimpleLineIcons
                name={'home'}
                size={30}
              />
            );
          },
          tabBarLabel: ({focused}) => {
            return (
              <Text
                style={{fontSize: 14, fontWeight: focused ? 'bold' : 'normal'}}>
                Home
              </Text>
            );
          },
        }}
        name="Home"
        component={Home}
      />
      <Bottom.Screen
        options={{
          tabBarIcon: ({focused}) => {
            return focused ? (
              <FontAwesome
                name={'history'}
                style={{tintColor: focused ? Black : Gray}}
                size={30}
              />
            ) : (
              <MaterialCommunityIcons name={'history'} size={30} />
            );
          },
          tabBarLabel: ({focused}) => {
            return (
              <Text
                style={{fontSize: 14, fontWeight: focused ? 'bold' : 'normal'}}>
                History
              </Text>
            );
          },
        }}
        name="Search"
        component={Search}
      />
      <Bottom.Screen
        options={{
          tabBarIcon: ({focused}) => {
            return focused ? (
              <Ionicons
                name={'bulb'}
                style={{tintColor: focused ? Black : Gray}}
                size={30}
              />
            ) : (
              <Ionicons name={'bulb-outline'} size={30} />
            );
          },
          tabBarLabel: ({focused}) => {
            return (
              <Text
                style={{fontSize: 14, fontWeight: focused ? 'bold' : 'normal'}}>
                Quiz
              </Text>
            );
          },
        }}
        name="Quiz"
        component={Quiz}
      />
      <Bottom.Screen
        options={{
          tabBarIcon: ({focused}) => {
            return focused?(
              <FontAwesome
                name={'user'}
                size={30}
              />
            ): (<FontAwesome name={'user-o'} size={25}/>)
          },
          tabBarLabel: ({focused}) => {
            return (
              <Text
                style={{fontSize: 14, fontWeight: focused ? 'bold' : 'normal'}}>
                Profile
              </Text>
            );
          },
        }}
        name="Profile"
        component={Profile}
      />
    </Bottom.Navigator>
  );
};

export default HomeScreenStu;

const styles = StyleSheet.create({});
