import React from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';

export default function MenuScreen({ navigation }) {
  return (
      <View style={styles.container}>
            <Text style={styles.title}>🎮 Juego de Adivinanzas</Text>
                  <Button title="Jugar" onPress={() => navigation.navigate("ModeSelect")} />
                        <Button title="Configuración" onPress={() => navigation.navigate("Config")} />
                            </View>
                              );
                              }

                              const styles = StyleSheet.create({
                                container: { flex: 1, justifyContent: 'center', alignItems: 'center' },
                                  title: { fontSize: 28, fontWeight: 'bold', marginBottom: 30 }
                                  });