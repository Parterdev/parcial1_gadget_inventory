import React from 'react';
import {NavigationContainer} from '@react-navigation/native';

import {ThemeProvider} from './src/context';
import {RootNavigator} from './src/navigation';

function App(): React.JSX.Element {
  return (
    <ThemeProvider>
      <NavigationContainer>
        <RootNavigator />
      </NavigationContainer>
    </ThemeProvider>
  );
}

export default App;