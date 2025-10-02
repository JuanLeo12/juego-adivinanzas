import React from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';

export default function ResultScreen({ route, navigation }) {
  const { score, mode, timePlayed } = route.params;

    return (
        <View style={styles.container}>
              <Text style={styles.title}>🎉 ¡Fin del juego!</Text>
                    <Text>Puntaje: {score}</Text>
                          {mode === "count" && <Text>Tiempo empleado: {timePlayed} s</Text>}

                                <Button title="Volver al menú" onPress={() => navigation.navigate("Menu")} />
                                    </View>
                                      );
                                      }

                                      const styles = StyleSheet.create({
                                        container: { flex:1, justifyContent:"center", alignItems:"center" },
                                          title: { fontSize:24, fontWeight:"bold", marginBottom:20 }
                                          });