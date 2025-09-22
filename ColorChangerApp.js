import React, { useState } from 'react';
import { View,Text, Button, StyleSheet } from 'react-native';

const ColorChangerApp = () => {
  const [bgColor, setBgColor] = useState('white');

  return (
    <View style={[styles.container, { backgroundColor: bgColor }]}>
        <Text style={styles.title}>Colorchange App</Text>
  
      <Button title="White" onPress={() => setBgColor('white')} />
      <Button title="Light Blue" onPress={() => setBgColor('lightblue')} />
      <Button title="Light Green" onPress={() => setBgColor('lightgreen')} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 9,
    padding: 100,
    justifyContent: 'center',
  },
  title: {
    fontSize: 24,
    marginBottom: 100,
  },
});

export default ColorChangerApp;