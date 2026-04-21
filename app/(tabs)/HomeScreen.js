// screens/HomeScreen.js
import React from 'react';
import { Alert, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

export default function HomeScreen() {
  const handleEmailPress = () => {
    Alert.alert(
      'Contact Me',
      'Would you like to send me an email?',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Yes', onPress: () => console.log('Email sent!') },
      ]
    );
  };

  const handleMessagePress = () => {
    Alert.alert('Message', 'Opening chat...');
  };

  const handlePortfolioPress = () => {
    Alert.alert(
      'Portfolio',
      'Redirecting to portfolio showcase...',
      [{ text: 'OK', onPress: () => console.log('Portfolio opened!') }]
    );
  };

  return (
    <View style={styles.container}>
      {/* Profile Header */}
      <View style={styles.header}>
        <Text style={styles.name}>John Doe</Text>
        <Text style={styles.role}>Full-Stack Developer</Text>
        <Text style={styles.description}>
          Passionate about building modern, scalable applications and crafting intuitive user experiences.
        </Text>
      </View>

      {/* Skills Section */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Core Skills</Text>
        <View style={styles.skillsList}>
          <Text style={styles.skill}>• React Native</Text>
          <Text style={styles.skill}>• JavaScript / TypeScript</Text>
          <Text style={styles.skill}>• UI/UX Design</Text>
          <Text style={styles.skill}>• Backend APIs</Text>
        </View>
      </View>

      {/* Portfolio Showcase */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Portfolio Highlights</Text>
        <View style={styles.portfolioList}>
          <Text style={styles.portfolioItem}>• Personal Portfolio App</Text>
          <Text style={styles.portfolioItem}>• E-commerce Demo</Text>
          <Text style={styles.portfolioItem}>• Blog Website</Text>
        </View>
      </View>

      {/* Contact Section */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Get in Touch</Text>
        <TextInput
          style={styles.input}
          placeholder="Enter your email"
          keyboardType="email-address"
        />
        <View style={styles.buttonRow}>
          <TouchableOpacity style={styles.buttonPrimary} onPress={handleEmailPress}>
            <Text style={styles.buttonText}>Send Email</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.buttonSecondary} onPress={handleMessagePress}>
            <Text style={styles.buttonText}>Message</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.buttonSecondary} onPress={handlePortfolioPress}>
            <Text style={styles.buttonText}>View Portfolio</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 25,
    backgroundColor: '#f0f4f8',
  },
  header: {
    marginBottom: 20,
    alignItems: 'flex-start',
  },
  name: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#1a73e8',
  },
  role: {
    fontSize: 20,
    fontWeight: '600',
    color: '#333',
    marginBottom: 10,
  },
  description: {
    fontSize: 16,
    color: '#555',
    lineHeight: 22,
  },
  section: {
    marginTop: 20,
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: '#1a73e8',
    marginBottom: 10,
  },
  skillsList: {
    marginLeft: 10,
  },
  skill: {
    fontSize: 16,
    color: '#444',
    marginBottom: 5,
  },
  portfolioList: {
    marginLeft: 10,
  },
  portfolioItem: {
    fontSize: 16,
    color: '#444',
    marginBottom: 5,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    padding: 10,
    marginBottom: 15,
    backgroundColor: '#fff',
  },
  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  buttonPrimary: {
    flex: 1,
    backgroundColor: '#1a73e8',
    padding: 12,
    borderRadius: 8,
    marginRight: 10,
    alignItems: 'center',
  },
  buttonSecondary: {
    flex: 1,
    backgroundColor: '#4285f4',
    padding: 12,
    borderRadius: 8,
    marginLeft: 5,
    alignItems: 'center',
  },
  buttonText: {
    color: '#fff',
    fontWeight: '600',
  },
});
