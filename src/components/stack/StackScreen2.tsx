import { Button, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { RouteProp, useNavigation, useRoute } from '@react-navigation/native'
import { StackDemoParams } from './StackScreenDemo'
import { StackNavigationProp } from '@react-navigation/stack'


type Screen2Route = RouteProp<StackDemoParams,'StackScreen2'>
type Screen2Nav = StackNavigationProp<StackDemoParams,'StackScreen2'>

const StackScreen2 = () => {

    const Navigation = useNavigation<Screen2Nav>()
    const route = useRoute<Screen2Route>()
    const {message} = route.params

  return (
    <View>
      <Text>StackScreen2</Text>
      <Text>{message}</Text>
      <Button
       onPress={()=> Navigation.goBack()}
       title='Go Back to Screen 1'></Button>
    </View>
  )
}

export default StackScreen2

const styles = StyleSheet.create({})