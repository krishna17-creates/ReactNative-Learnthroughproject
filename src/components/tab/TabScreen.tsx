import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs'
import TabScreen1 from './TabScreen1'
import TabScreen2 from './TabScreen2'

    type BottomTabParamsList={
        TabScreen1 :undefined,
        TabScreen2 :undefined,
    }

const TabScreenDemo = () => {

    
const TabNav = createBottomTabNavigator<BottomTabParamsList>()

  return (
    <TabNav.Navigator>
        <TabNav.Screen name='TabScreen1' component={TabScreen1}></TabNav.Screen>
         <TabNav.Screen name='TabScreen2' component={TabScreen2}></TabNav.Screen>

    </TabNav.Navigator>
  )
}

export default TabScreenDemo

const styles = StyleSheet.create({})