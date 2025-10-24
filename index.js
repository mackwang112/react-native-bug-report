import React from 'react';
import { AppRegistry, View, Text } from 'react-native';

let count = 0;

const App = () => {
  console.log('render App...................' + ++count)
  throw new Error("Test Error: count=" + count);
  return (
    <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
      <Text>React Native Project 77</Text>
    </View>
  )
};

AppRegistry.registerComponent('ReactNativeProject77', () => App);