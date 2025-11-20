import {StyleSheet, Text, View} from 'react-native';
import React from 'react';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import Home from './bottomTabs/Home';
import Experiment from './bottomTabs/Experiment';
import Profile from './bottomTabs/Profile';
import SimpleLineIcons from 'react-native-vector-icons/SimpleLineIcons';
import Ionicons from 'react-native-vector-icons/Ionicons';
import Entypo from 'react-native-vector-icons/Entypo';
import FontAwesome from 'react-native-vector-icons/FontAwesome';

import {Black, Gray, Primary_color} from './../../utils/color';

const Bottom = createBottomTabNavigator();
const HomeScreen = () => {
  return (
    <Bottom.Navigator screenOptions={{tabBarStyle: {height: 80}}}>
      <Bottom.Screen
        options={{
          tabBarIcon: ({focused}) => {
            return focused ? (
              <Entypo name={'home'} size={30} />
            ) : (
              <SimpleLineIcons name={'home'} size={30} />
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
              <Ionicons name={'flask'} size={30} />
            ) : (
              <Ionicons name={'flask-outline'} size={30} />
            );
          },
          tabBarLabel: ({focused}) => {
            return (
              <Text
                style={{fontSize: 14, fontWeight: focused ? 'bold' : 'normal'}}>
                Experiment
              </Text>
            );
          },
        }}
        name="Experiment"
        component={Experiment}
      />
      <Bottom.Screen
        options={{
          tabBarIcon: ({focused}) => {
            return focused ? (
              <FontAwesome name={'user'} size={30} />
            ) : (
              <FontAwesome name={'user-o'} size={25} />
            );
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

export default HomeScreen;

const styles = StyleSheet.create({});
