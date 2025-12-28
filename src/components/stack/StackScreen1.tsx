import { Button, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { NativeStackNavigationProp } from '@react-navigation/native-stack'
import {StackDemoParams} from './StackScreenDemo'
import { useNavigation } from '@react-navigation/native'


 type Stack1Nav = NativeStackNavigationProp<StackDemoParams, 'StackScreen1'>

const StackScreen1 = () => {

    const Navigation = useNavigation<Stack1Nav>();

  return (
    <View>
      <Text>StackScreen1</Text>
      <Button onPress={()=>Navigation.navigate('StackScreen2',{message:'This is written by me yayyy without this message screen 2 cannot be accesssed'})} title="Navigate to screen 2"></Button>
    </View>
  )
}

export default StackScreen1

const styles = StyleSheet.create({})