import { Button, StyleSheet, Text, View } from 'react-native';
import React from 'react';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamsList } from '../RootNavigator';

type HomeScreenNavigatorProp = NativeStackNavigationProp<
  RootStackParamsList,
  'Home'
>;

const Home = () => {
  const Navigation = useNavigation<HomeScreenNavigatorProp>();

  return (
    <View style={styles.home}>
      <Text style={{ fontSize: 25, fontWeight: 'bold' }}>Home</Text>
      <Button
        onPress={() => Navigation.navigate('StackScreenDemo')}
        title="Stack Navigation Demo"
      ></Button>
      <View style={{ padding: 10 }}></View>
      <Button
        onPress={() => Navigation.navigate('TabScreenDemo')}
        title="TAB Navigation Demo"
      ></Button>
      <View style={{ padding: 10 }}></View>

      <Button
        onPress={() => Navigation.navigate('SmallProject')}
        title="Small Project Showcase"
      ></Button>
      <View style={{ padding: 10 }}></View>

      <Button
        onPress={() => Navigation.navigate('AdvancedList')}
        title="FlatList Refresh"
      ></Button>
            <View style={{ padding: 10 }}></View>
      <Button
        onPress={() => Navigation.navigate('DataFetchApi')}
        title="DataFetchApi"
      ></Button>
    </View>
  );
};

export default Home;

const styles = StyleSheet.create({
  home: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
