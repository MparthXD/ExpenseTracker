import { StyleSheet, Text, View,Pressable} from 'react-native';
import React from 'react';
import { useRouter } from 'expo-router';
import {Redirect} from 'expo-router';




const index = () => {
  const router = useRouter();

  return (
    <View>
      <Text style={styles.title}>Expense Tracker</Text>
      <Pressable onPress={() => router.push('/login')}>
        <Text style={styles.button}>Login</Text>
      </Pressable>

      <Pressable onPress={() => router.push('/register')}>
        <Text style={styles.button}>Register</Text>
      </Pressable>
      
        
    </View>
  )
}

export default index

const styles = StyleSheet.create({
  title:{
    fontSize:30,
    fontWeight:'bold',
    textAlign:'center',
    marginTop:20,
    color:'#333'
  },
  button:{
    backgroundColor:"#4CAF50",
    padding:15,
    borderRadius:8,
    marginVertical:10,
    marginHorizontal:20,
    alignItems:'center',
    textAlign:'center',
    fontSize:18,
    fontWeight:'bold',
    color:'#fff'
  }
})
