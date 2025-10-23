import React from 'react';
import { AppRegistry, View } from 'react-native';
import Animated, { useSharedValue } from 'react-native-reanimated'

const App = () => {
  const width = useSharedValue(100);
  return (
    <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
      <Animated.View
        style={{
          position: 'absolute',
          width: 100,
          height: 100,
          opacity: 0.5,
          backgroundColor: 'blue',
        }}
      />
      <Animated.View
        style={{
          position: 'absolute',
          width,
          height: 100,
          opacity: 0.5,
          backgroundColor: 'red',
          transform: [{ rotate: '45deg' }],
          transformOrigin: ['50%', '50%', 0],
        }}
      />
    </View>
  )
};

AppRegistry.registerComponent('ReactNativeProject77', () => App);