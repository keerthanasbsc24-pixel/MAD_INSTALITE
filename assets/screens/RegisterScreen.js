import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from 'react-native';

export default function RegisterScreen({ navigation }) {

  const [name,setName] = useState('');
  const [lastName,setLastName] = useState('');
  const [phoneNumber,setPhoneNumber] = useState('');
  const [dateOfBirth,setDateOfBirth] = useState('');
  const [email,setEmail] = useState('');
  const [password,setPassword] = useState('');
  const [confirmPassword,setConfirmPassword] = useState('');

  return (
    <View style={styles.container}>

      <Text style={styles.logo}>Register</Text>

      <TextInput
        placeholder="Name"
        placeholderTextColor="gray"
        style={styles.input}
        value={name}
        onChangeText={setName}
      />

      <TextInput
        placeholder="Last Name"
        placeholderTextColor="gray"
        style={styles.input}
        value={lastName}
        onChangeText={setLastName}
      />

      <TextInput
       placeholder="Phone Number"
       style={styles.input}
       keyboardType="phone-pad"
      />
      <TextInput
        placeholder="Date of Birth"
        placeholderTextColor="gray"
        style={styles.input}
        value={dateOfBirth}
        onChangeText={setDateOfBirth}
      />

      <TextInput
        placeholder="Email"
        placeholderTextColor="gray"
        style={styles.input}
        value={email}
        onChangeText={setEmail}
      />

      <TextInput
        placeholder="Password"
        placeholderTextColor="gray"
        style={styles.input}
        secureTextEntry
        value={password}
        onChangeText={setPassword}
      />

      <TextInput
        placeholder="Confirm Password"
        placeholderTextColor="gray"
        style={styles.input}
        secureTextEntry
        value={confirmPassword}
        onChangeText={setConfirmPassword}
      />

      <TouchableOpacity
        style={styles.button}
        onPress={() => navigation.navigate('Login')}
      >
        <Text style={styles.buttonText}>Register</Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={() => navigation.navigate('Login')}>
        <Text style={styles.link}>Already have an account? Login</Text>
      </TouchableOpacity>

    </View>
  );
}

const styles = StyleSheet.create({

container:{
flex:1,
justifyContent:'center',
padding:30,
backgroundColor:'white'
},

logo:{
fontSize:32,
fontWeight:'bold',
textAlign:'center',
marginBottom:40
},

input:{
borderWidth:1,
borderColor:'#ccc',
padding:10,
marginBottom:15,
borderRadius:8
},

button:{
backgroundColor:'#3897f0',
padding:12,
borderRadius:8
},

buttonText:{
color:'white',
textAlign:'center',
fontWeight:'bold'
},

link:{
textAlign:'center',
marginTop:15,
color:'#3897f0'
}

});



