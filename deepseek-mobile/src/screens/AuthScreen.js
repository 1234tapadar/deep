import React, { useState } from 'react';
import { View, Text, TextInput, Button, Alert } from 'react-native';
import { generateWallet } from '../utils/wallet'; // Helper function

export default function AuthScreen() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [mobile, setMobile] = useState('');
  const [password, setPassword] = useState('');
  const [wallet, setWallet] = useState('');

  const handleSignup = () => {
    if (!name || !email || !mobile || !password) {
      Alert.alert('Error', 'All fields are required!');
      return;
    }
    const mnemonic = generateWallet(); // From wallet.js
    setWallet(mnemonic);
    Alert.alert('Success', 'Account created! Backup: ' + mnemonic);
  };

  return (
    <View style={{ padding: 20 }}>
      <Text>DeepSeek Chain Signup</Text>
      <TextInput placeholder="Name" value={name} onChangeText={setName} />
      <TextInput placeholder="Email" value={email} onChangeText={setEmail} />
      <TextInput placeholder="Mobile" value={mobile} onChangeText={setMobile} />
      <TextInput 
        placeholder="Password" 
        secureTextEntry 
        value={password} 
        onChangeText={setPassword} 
      />
      <Button title="Sign Up" onPress={handleSignup} />
      {wallet ? <Text>Wallet: {wallet}</Text> : null}
    </View>
  );
}