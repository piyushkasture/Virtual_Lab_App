import {View, Text} from 'react-native';
import React from 'react';
import {createStackNavigator} from '@react-navigation/stack';
import {NavigationContainer, TabRouter} from '@react-navigation/native';
import Splash from '../screens/Splash';
import ChooseUserType from '../screens/ChooseUserType';
import Stulogin from '../screens/login/Stulogin';
import Tealogin from '../screens/login/Tealogin';
import StuSignup from '../screens/login/StuSignup';
import TeaSignup from '../screens/login/TeaSignup';
import HomeScreen from '../screens/teacher/HomeScreen';
import AddExperiment from '../screens/teacher/AddExperi/AddExperiment';
import ExperimentView from '../screens/teacher/AddExperi/ExperimentView';
import AddDetails from '../screens/teacher/AddExperi/AddDetails';
import EditExperiment from '../screens/teacher/AddExperi/EditExperiment';
import HomeScreenStu from '../screens/student/HomeScreenStu';
import ExperimentViewStu from '../screens/student/Experiments/ExperimentViewStu';
import Simulation from '../screens/student/simulation/Simulation';

const Stack = createStackNavigator();
const MainNavigation = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen
          name="Splash"
          component={Splash}
          options={{headerShown: false}}
        />
        <Stack.Screen
          name="ChooseUserType"
          component={ChooseUserType}
          options={{headerShown: false}}
        />
        
        <Stack.Screen
          name="StudentLogin"
          component={Stulogin}
          options={{headerShown: false}}
        />
        <Stack.Screen
          name="StudentSignup"
          component={StuSignup}
          options={{headerShown: false}}
        />
        <Stack.Screen
          name="TeacherLogin"
          component={Tealogin}
          options={{headerShown: false}}
        />
        <Stack.Screen
          name="TeacherSignup"
          component={TeaSignup}
          options={{headerShown: false}}
        />
        <Stack.Screen
          name="TeacherDashboard"
          component={HomeScreen}
          options={{headerShown: false}}
        />
        <Stack.Screen
          name="Add Experiments"
          component={AddExperiment}
          options={{headerShown: true}}
        />
        <Stack.Screen
          name="Experiment View"
          component={ExperimentView}
          options={{headerShown: true}}
        />
        <Stack.Screen
          name="Add Details"
          component={AddDetails}
          options={{headerShown: true}}
        />
        <Stack.Screen
          name="Edit Experiment"
          component={EditExperiment}
          options={{headerShown: true}}
        />
        <Stack.Screen
          name="StudentDashboard"
          component={HomeScreenStu}
          options={{headerShown: false}}
        />
        <Stack.Screen
          name="Experiment Details"
          component={ExperimentViewStu}
          options={{headerShown: true}}
        />
        <Stack.Screen
          name="Simulation"
          component={Simulation}
          options={{headerShown: true}}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default MainNavigation;
