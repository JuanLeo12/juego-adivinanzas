import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';

import MenuScreen from './src/screens/MenuScreen';
import ModeSelectScreen from './src/screens/ModeSelectScreen';
import GameScreen from './src/screens/GameScreen';
import ConfigScreen from './src/screens/ConfigScreen';
import ResultScreen from './src/screens/ResultScreen';

const Stack = createStackNavigator();

export default function App() {
  return (
      <NavigationContainer>
            <Stack.Navigator initialRouteName="Menu">
                    <Stack.Screen name="Menu" component={MenuScreen} />
                            <Stack.Screen name="ModeSelect" component={ModeSelectScreen} />
                                    <Stack.Screen name="Game" component={GameScreen} />
                                            <Stack.Screen name="Config" component={ConfigScreen} />
                                                    <Stack.Screen name="Result" component={ResultScreen} />
                                                          </Stack.Navigator>
                                                              </NavigationContainer>
                                                                );
                                                                }