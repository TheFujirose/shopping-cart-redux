/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import {
        SafeAreaProvider,
} from 'react-native-safe-area-context';
import React from 'react';
import { Provider } from 'react-redux';
import { store } from './src/store';
import { AppNavigator } from './src/navigation/AppNavigator';

function App() {
        return (
                <SafeAreaProvider>
                        <Provider store={store}>
                                <AppNavigator />
                        </Provider>
                </SafeAreaProvider>
        );
}

export default App;
