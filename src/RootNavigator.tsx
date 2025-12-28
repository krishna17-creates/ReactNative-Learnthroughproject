import { StyleSheet, Text, View } from 'react-native'
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import React from 'react'
import Home from './screens/Home';
import StackScreenDemo from './components/stack/StackScreenDemo';
import TabScreenDemo from './components/tab/TabScreen';
import SmallProject from './smallProject/SmallProject';
import AdvancedList from './components/AdvancedList';
import DataFetchList from './components/DataFetchList';

const Stack = createNativeStackNavigator();

export type RootStackParamsList={
    Home :undefined;
    StackScreenDemo :undefined;
    TabScreenDemo :undefined;
    SmallProject: undefined;
    AdvancedList : undefined;
    DataFetchApi :undefined;
    
}

function RootNavigator() {
  return (
    <Stack.Navigator>
        <Stack.Screen name='Home' component={Home}></Stack.Screen>
        <Stack.Screen name='StackScreenDemo' component={StackScreenDemo}></Stack.Screen>
        <Stack.Screen name='TabScreenDemo' component={TabScreenDemo}></Stack.Screen>
        <Stack.Screen name='SmallProject' component={SmallProject} options={{ title: 'Product Showcase' }}></Stack.Screen>
        <Stack.Screen name='AdvancedList' component={AdvancedList}/>
        <Stack.Screen name='DataFetchApi' component={DataFetchList}/>




    </Stack.Navigator>
  );
}


export default RootNavigator

const styles = StyleSheet.create({})