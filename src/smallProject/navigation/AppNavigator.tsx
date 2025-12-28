import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import ProductStackNavigator from './ProductStackNavigator';
import CartScreen from '../screens/CartScreen'
import ProfileScreen from '../screens/ProfileScreen';
import { TabParamList } from '../types';

const Tab = createBottomTabNavigator<TabParamList>();

const AppNavigator = () => {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarStyle: { height: 54 },
        tabBarLabelStyle: { fontSize: 12 },
      }}>
      <Tab.Screen name="Products" component={ProductStackNavigator} />
      <Tab.Screen name="Cart" component={CartScreen} />
      <Tab.Screen name="Profile" component={ProfileScreen} />
    </Tab.Navigator>
  );
};

export default AppNavigator;
