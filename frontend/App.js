import React, { useEffect, useState } from 'react';
import Constants from 'expo-constants';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { Pressable, StyleSheet, Text, TextInput, View, NativeModules, Platform } from 'react-native';

const SERVER_PORT = '5007';
const scriptURL = NativeModules.SourceCode?.scriptURL || '';
const hostMatch = scriptURL.match(/(?:exp|http|https):\/\/([^:\/]+)(?::\d+)?/);
const hostUri = Constants.expoConfig?.hostUri || '';
const hostFromExpo = hostUri ? hostUri.split(':')[0] : '';
const rawHost = hostFromExpo || hostMatch?.[1] || 'localhost';
const isLoopback = rawHost === 'localhost' || rawHost === '127.0.0.1';
const host = isLoopback ? (Platform.OS === 'android' ? '10.0.2.2' : 'localhost') : rawHost;
const BASE_URL = `http://${host}:${SERVER_PORT}`;

export default function App() {
  const [profile, setProfile] = useState({ id: 1, name: '', email: '', phone: '' });
  const [saved, setSaved] = useState('');

  useEffect(() => {
    fetch(`${BASE_URL}/profile/1`).then((r) => r.json()).then(setProfile);
  }, []);

  const save = async () => {
    await fetch(`${BASE_URL}/profile/1`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(profile),
    });
    setSaved('Profile updated');
  };

  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.container}>
        <View style={styles.headerWrap}>
          <Text style={styles.header}>Social Profile</Text>
          <Text style={styles.subHeader}>View and edit your account information</Text>
        </View>
        <View style={styles.card}>
          <Text style={styles.label}>Full Name</Text>
          <TextInput style={styles.input} value={profile.name} onChangeText={(v) => setProfile({ ...profile, name: v })} placeholder="Name" />
          <Text style={styles.label}>Email</Text>
          <TextInput style={styles.input} value={profile.email} onChangeText={(v) => setProfile({ ...profile, email: v })} placeholder="Email" keyboardType="email-address" />
          <Text style={styles.label}>Phone</Text>
          <TextInput style={styles.input} value={profile.phone} onChangeText={(v) => setProfile({ ...profile, phone: v })} placeholder="Phone" keyboardType="phone-pad" />
          <Pressable style={styles.button} onPress={save}><Text style={styles.buttonText}>Save Changes</Text></Pressable>
          {saved ? <Text style={styles.msg}>{saved}</Text> : null}
        </View>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#EEF3FA' },
  headerWrap: { paddingHorizontal: 18, paddingTop: 10 },
  header: { fontSize: 30, fontWeight: '800', color: '#0B1B37' },
  subHeader: { fontSize: 14, color: '#5A6F91', marginTop: 2 },
  card: {
    backgroundColor: '#fff',
    borderRadius: 22,
    padding: 16,
    margin: 16,
    shadowColor: '#10203C',
    shadowOpacity: 0.08,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
    elevation: 3,
  },
  label: { color: '#3A4E6F', fontSize: 12, marginBottom: 6, fontWeight: '700' },
  input: { backgroundColor: '#F1F5FC', borderRadius: 12, paddingHorizontal: 12, paddingVertical: 11, marginBottom: 10, color: '#142543' },
  button: { backgroundColor: '#0B57D0', borderRadius: 12, alignItems: 'center', paddingVertical: 12, marginTop: 6 },
  buttonText: { color: '#fff', fontWeight: '800' },
  msg: { marginTop: 10, color: '#1E8E3E', fontWeight: '700' },
});


