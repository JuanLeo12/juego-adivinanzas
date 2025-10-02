import React from 'react';
import { View, Text, Image, StyleSheet } from 'react-native';

export default function CharacterCard({ name, image }) {
  return (
      <View style={styles.card}>
            <Image source={{ uri: image }} style={styles.img} />
                  <Text style={styles.name}>{name}</Text>
                      </View>
                        );
                        }

                        const styles = StyleSheet.create({
                          card: {
                              alignItems: 'center',
                                  padding: 20,
                                    },
                                      img: {
                                          width: 200,
                                              height: 200,
                                                  resizeMode: 'contain',
                                                    },
                                                      name: {
                                                          fontSize: 22,
                                                              fontWeight: 'bold',
                                                                  marginTop: 10,
                                                                    },
                                                                    });