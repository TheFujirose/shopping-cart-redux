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
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { store } from './src/store';
import ProductListScreen from './src/screens/ProductListScreen';
import CartScreen from './src/screens/CartScreen';


/**
 * Object type with mapping for route names to the param of the route.
 * Important for typechecking
*/
export type RootStackParamList = {
	Products: { title: string };
	Cart: { title: string };

}

//Pass types as generics
const Stack = createStackNavigator<RootStackParamList>();

function App() {
	return (
		<SafeAreaProvider>
			<Provider store={store}>
				<NavigationContainer>
					<Stack.Navigator
						initialRouteName="Products"
						screenOptions={{
							headerStyle: {
								backgroundColor: '#3498db',
							},
							headerTintColor: '#fff',
							headerTitleStyle: {
								fontWeight: 'bold',
							},
						}}
					>
						<Stack.Screen
							name="Products"
							component={ProductListScreen}
							options={{ title: 'Shop' }}
						/>
						<Stack.Screen
							name="Cart"
							component={CartScreen}
							options={{ title: 'Shopping Cart' }}
						/>
					</Stack.Navigator>
				</NavigationContainer>
			</Provider>
		</SafeAreaProvider>
	);
}

export default App;
