import { StyleSheet, Text, View,TextInput,Pressable,Alert } from 'react-native'
import React from 'react';
import { useState } from 'react';
import { useAuth} from '../../src/auth/AuthContext';

export default function register() {
  const {register} = useAuth();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading , setLoading] = useState(false);

const handleRegister = async () =>{
    if(!name || !email || !password){
        Alert.alert('Error','Please enter all fields');
        return;
    }
    try{
        setLoading(true);
        await register(email,password,name)
    }catch (err: any) {
  console.log(err)
  Alert.alert(
    'Registration Failed',
    err?.message || JSON.stringify(err)
  )
}finally{
        setLoading(false);
    }
}
  return (
    <View>
      <TextInput
        placeholder="Name"
        value={name}
        onChangeText={setName}
        style={styles.input}
      />

      <TextInput
        placeholder="Email"
        value={email}
        onChangeText={setEmail}
        style={styles.input}
        autoCapitalize="none"
      />

      <TextInput
        placeholder="Password"
        value={password}
        onChangeText={setPassword}
        style={styles.input}
        secureTextEntry
      />

      <Pressable style={styles.button} onPress={handleRegister} disabled={loading}>
        <Text>{loading ? 'Creating account...' : 'Register'}</Text>
      </Pressable>
    </View>
  )
}

const styles = StyleSheet.create({
    input:{
        borderWidth:1,
        borderColor:'#d81616ff',
        padding:10,
        margin:10,
        borderRadius:8,
        fontSize:16
    },
    button:{
    backgroundColor:"#4CAF50",
    padding:15,
    borderRadius:8,
    marginVertical:10,
    marginHorizontal:20,
    alignItems:'center',
    textAlign:'center',
    fontSize:24,
    fontWeight:'bold',
    color:'#fff'
    }

})