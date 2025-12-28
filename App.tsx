import { StyleSheet } from 'react-native'
import { NavigationContainer } from '@react-navigation/native';
import React from 'react'
import RootNavigator from './src/RootNavigator';

const App = () => {
  return (
    <NavigationContainer>
      <RootNavigator/>
    </NavigationContainer>
  )
}

export default App

const styles = StyleSheet.create({
  headerText:{
    padding:20,
    fontSize:24,
    fontWeight:'bold',

    
  }
})