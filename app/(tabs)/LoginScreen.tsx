import { MaterialCommunityIcons } from "@expo/vector-icons";
import React, { useState } from 'react';
import { Image, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
export default function LoginScreen() {
  const [passwordVisible, setPasswordVisible] = useState(false);

  return (
    <View style={styles.container}>
    <Image source={require("../../src/assets/images/the_Candle.jpeg")}
    style={styles.Logo}/>
     <Text style={styles.LogoText}>The Candle Stick</Text>
     
      <View style={styles.content}>
        <Text style={styles.title}>Welcome Back!</Text>

        {/*Username Input*/}
        <View style={styles.inputcontainer}>
          <MaterialCommunityIcons name="account-outline" size={24} color='#555' />
          <TextInput
            style={styles.input}
            placeholder="Enter Username"
            placeholderTextColor={"#aaa"} />
        </View>

        {/* password Input */}
        <View style={styles.inputcontainer}>
          <MaterialCommunityIcons name="lock-outline" size={24} color="#555" />
          <TextInput
            style={styles.input}
            placeholder="Enter Password"
            placeholderTextColor="#aaa"
            secureTextEntry={!passwordVisible} />
          <TouchableOpacity onPress={() => setPasswordVisible(!passwordVisible)}>
            <MaterialCommunityIcons
              name={passwordVisible ? "eye-off-outline" : "eye-off-outline"}
              size={24}
              color="#555"
            />
          </TouchableOpacity>
        </View>

        {/* Forget Password*/}
        <TouchableOpacity style={styles.forgotPassword}>
          <Text style={styles.forgotText}>Forget Password</Text>
        </TouchableOpacity>

        {/* Sign Button*/}
        <TouchableOpacity style={styles.signInButton}>
          <Text style={styles.signInText}>SIGN IN</Text>
        </TouchableOpacity>

        {/* Divider*/}
        <View style={styles.dividerContainer}>
          <View style={styles.line} />
          <Text style={styles.orText}>or</Text>
          <View style={styles.line} />
        </View>

        {/* Social Button*/}
        <View style={styles.socialContainer}>
          <TouchableOpacity style={styles.socialButton}>
            <MaterialCommunityIcons name="google" size={32} color="red" />
          </TouchableOpacity>
          <View style={styles.verticalLine} />
          <TouchableOpacity style={styles.socialButton}>
            <MaterialCommunityIcons name="apple" size={35} color="black" />
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );   
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },
  content: {
    paddingHorizontal: 30,
    justifyContent: 'center',
    flex: 1,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 20,
    color: "#222",
  },
  inputcontainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: "#eee",
    borderRadius: 10,
    paddingHorizontal: 15,
    height: 55,
    marginBottom: 15,
    backgroundColor: "#fff",
    // Shadow for iOS
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    // Elevation for Android
    elevation: 2,
  },
  input: {
    flex: 1,
    marginLeft: 10,
    fontSize: 16,
  },
  forgotPassword: {
    alignSelf: 'flex-end',
    marginBottom: 25,
  },
  forgotText: {
    color: '#007AFF',
    fontWeight: '500',
  },
  signInButton: {
    backgroundColor: '#007AFF',
    borderRadius: 8,
    height: 55,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 30,
  },
  signInText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  dividerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 30,
  },
  line: {
    flex: 1,
    height: 1,
    backgroundColor: '#eee',
  },
  orText: {
    marginHorizontal: 10,
    color: '#888',
  },
  socialContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  socialButton: {
    paddingHorizontal: 20,
  },
  verticalLine: {
    width: 1,
    height: 40,
    backgroundColor: '#eee',
  },
  Logo:{
    width: 80,
    height: 80,
    marginHorizontal:'auto',
    marginTop: 80,
    borderRadius: 11
  },
  LogoText:{
    fontSize:18,
    textAlign:'center',
    marginTop: 11,
    color:"#acddfa",
    fontWeight:"bold"
  }
});