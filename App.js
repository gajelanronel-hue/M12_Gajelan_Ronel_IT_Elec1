import React from 'react';
import { SafeAreaView } from 'react-native';
// Import one of your components
import CounterApp from './CounterApp';
import ColorChangerApp from './ColorChangerApp';

const App = () => {
  return (
    <SafeAreaView style={{ flex: 1 }}>
      {/* Show either component */}
      <CounterApp />
      {/* <ColorChangerApp /> */}
    </SafeAreaView>
  );
};

export default App;