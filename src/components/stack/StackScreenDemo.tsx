import { StyleSheet, Text, View } from 'react-native';
import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import StackScreen1 from './StackScreen1';
import StackScreen2 from './StackScreen2';

export type StackDemoParams={
    StackScreen1 :undefined;
    StackScreen2 :{
        message : String,
    }
}

const StackScreenDemo = () => {

    const Stack = createStackNavigator<StackDemoParams>()

  return (
    <Stack.Navigator>
      <Stack.Screen
      options={{title : 'Stack Screen first'}}
       name="StackScreen1" component={StackScreen1}></Stack.Screen>
      <Stack.Screen name="StackScreen2" component={StackScreen2}></Stack.Screen>
    </Stack.Navigator>
  );
};

export default StackScreenDemo;

const styles = StyleSheet.create({});
