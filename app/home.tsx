import React from 'react';
import { Button, StyleSheet, Text, View } from 'react-native';

export default function HomeScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.name}>John Doe</Text>
      <Text style={styles.description}>Aspiring Developer | Designer | Creator</Text>
      <Text style={styles.sectionTitle}>Skills</Text>
      <Text>- React Native</Text>
      <Text>- JavaScript / TypeScript</Text>
      <Text>- UI/UX Design</Text>
      <Text style={styles.sectionTitle}>Portfolio</Text>
      <Text>• Personal Portfolio App</Text>
      <Text>• E-commerce Demo</Text>
      <Text>• Blog Website</Text>
      <Button title="Contact Me" onPress={() => alert('Email: johndoe@example.com')} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, justifyContent: 'center' },
  name: { fontSize: 28, fontWeight: 'bold', marginBottom: 5 },
  description: { fontSize: 16, marginBottom: 20 },
  sectionTitle: { fontSize: 20, fontWeight: '600', marginTop: 15 },
});

