import React from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';

export default function ConfigScreen({ navigation }) {
  return (
      <View style={styles.container}>
            <Text style={styles.title}>⚙️ Configuración</Text>
                  <Button title="Volver al Menú" onPress={() => navigation.goBack()} />
                      </View>
                        );
                        }

                        const styles = StyleSheet.create({
                          container: { flex: 1, justifyContent: 'center', alignItems: 'center' },
                            title: { fontSize: 24, fontWeight: 'bold', marginBottom: 20 }
                            });