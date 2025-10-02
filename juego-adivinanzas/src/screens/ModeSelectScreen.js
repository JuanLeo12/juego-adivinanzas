import React, { useState } from 'react';
import { View, Text, Button, StyleSheet, Picker } from 'react-native';

export default function ModeSelectScreen({ navigation }) {
  const [mode, setMode] = useState("time");
    const [time, setTime] = useState(1);
      const [count, setCount] = useState(5);

        const startGame = () => {
            navigation.navigate("Game", { mode, time, count });
              };

                return (
                    <View style={styles.container}>
                          <Text style={styles.title}>Elige modo de juego</Text>

                                <Text style={styles.label}>Modo:</Text>
                                      <Picker selectedValue={mode} onValueChange={setMode} style={styles.picker}>
                                              <Picker.Item label="⏳ Tiempo límite" value="time" />
                                                      <Picker.Item label="🎯 Cantidad fija" value="count" />
                                                            </Picker>

                                                                  {mode === "time" && (
                                                                          <>
                                                                                    <Text style={styles.label}>Minutos (1 a 5):</Text>
                                                                                              <Picker selectedValue={time} onValueChange={setTime} style={styles.picker}>
                                                                                                          {[1,2,3,4,5].map(n => <Picker.Item key={n} label={`${n}`} value={n} />)}
                                                                                                                    </Picker>
                                                                                                                            </>
                                                                                                                                  )}

                                                                                                                                        {mode === "count" && (
                                                                                                                                                <>
                                                                                                                                                          <Text style={styles.label}>Cantidad de personajes (5 a 30):</Text>
                                                                                                                                                                    <Picker selectedValue={count} onValueChange={setCount} style={styles.picker}>
                                                                                                                                                                                {Array.from({ length: 26 }, (_, i) => i + 5).map(n => 
                                                                                                                                                                                              <Picker.Item key={n} label={`${n}`} value={n} />
                                                                                                                                                                                                          )}
                                                                                                                                                                                                                    </Picker>
                                                                                                                                                                                                                            </>
                                                                                                                                                                                                                                  )}

                                                                                                                                                                                                                                        <Button title="Comenzar" onPress={startGame} />
                                                                                                                                                                                                                                            </View>
                                                                                                                                                                                                                                              );
                                                                                                                                                                                                                                              }

                                                                                                                                                                                                                                              const styles = StyleSheet.create({
                                                                                                                                                                                                                                                container: { flex:1, justifyContent:"center", alignItems:"center" },
                                                                                                                                                                                                                                                  title: { fontSize:24, fontWeight:"bold", marginBottom:20 },
                                                                                                                                                                                                                                                    label: { marginTop:10, fontWeight:"600" },
                                                                                                                                                                                                                                                      picker: { width:200, marginVertical:10 }
                                                                                                                                                                                                                                                      });