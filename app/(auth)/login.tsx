import { StyleSheet, Text, View,Pressable,TextInput,Alert } from 'react-native'
import React from 'react';
import {useState} from 'react';
import { useRouter } from 'expo-router';
import { useAuth } from '../../src/auth/AuthContext';






export default function Login() {
    const {login} = useAuth();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [loading , setLoading] = useState(false);

const handleLogin = async () =>{
    if(!email || !password){
        Alert.alert('Error','Please enter both email and password');
        return;
    }
    try{
        setLoading(true);
        await login(email,password)
    }catch(err: any){
        Alert.alert('Login Failed', err.message || 'An error occurred during login.');
    }finally{
        setLoading(false);
    }
}
return(
    <View>
        <TextInput
        placeholder='Email'
        value={email}
        onChangeText={setEmail}
        style={styles.Input}
        autocapitalize='none'
/>

        <TextInput
        placeholder='Password'
        value={password}
        onChangeText={setPassword}
        style={styles.Input}
        secureTextEntry
/>

        <Pressable style={styles.button} onPress={handleLogin} disabled={loading}>
            <Text style={{color:'white', fontSize:18}}>{loading ? 'Logging in...' : 'Login'}</Text>
        </Pressable>
    </View>

)
}




const styles = StyleSheet.create({
    Input:{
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
        fontSize:20,
        fontWeight:'bold',
        
    }
})