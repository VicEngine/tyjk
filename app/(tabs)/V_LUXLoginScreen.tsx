import AntDesign from '@expo/vector-icons/AntDesign';
import Entypo from '@expo/vector-icons/Entypo';
import FontAwesome from '@expo/vector-icons/FontAwesome';
import { Image, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

export default function V_LUXELoginScreen() {
    return (

        <View style={styles.container}>
            <Image source={require("../../src/assets/images/metallic-cube.jpg")}
                style={styles.Logoimage} />
            <Text style={styles.LogoText}>The Cube</Text>
                <View style={styles.content}>
                    <Text style={styles.title}>Welcome Back!</Text>

                    {/* User input*/}
                    <View style={styles.inputcontainer}>
                        <FontAwesome name="user-secret" size={24} color="black" />
                        <TextInput style={styles.username}
                            placeholder='Enter Username'
                            placeholderTextColor={"#678"} />
                    </View>

                    {/* User Password*/}
                    <View style={styles.passwordcontainer}>
                        <Entypo name="lock" size={24} color="black" />
                        <TextInput style={styles.password}
                            placeholder='Enter Password'
                            placeholderTextColor={"#222"}
                            secureTextEntry keyboardType='number-pad'
                            />
                        <TouchableOpacity>
                            <AntDesign name="eye" size={24} color="black" />
                        </TouchableOpacity>
                    </View>

                    {/*Forget password*/}
                    <TouchableOpacity style={styles.forgetPassword}>
                        <Text style={styles.forget}>Forget Password</Text>
                    </TouchableOpacity>
                    {/* SignButton*/}
                    <View style={styles.SignButton}>
                        <TouchableOpacity>
                            <Text style={styles.SignInText}>SIGN IN</Text>
                        </TouchableOpacity>
                    </View>
                    {/* Divider*/}
                    <View style={styles.dividerContainer}>
                        <View style={styles.line} />
                        <Text style={styles.orText}>or</Text>
                        <View style={styles.line} />
                    </View>

                    {/* Social Buttom*/}
                    <View style={styles.socialcontainer}>
                        <TouchableOpacity style={styles.Logo}>
                            <AntDesign name="google" size={34} color="black" />
                        </TouchableOpacity>
                        <TouchableOpacity style={styles.Logo}>
                            <AntDesign name="apple" size={34} color="black" />
                        </TouchableOpacity>
                    </View>
                </View>
            </View>

    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#fff",
    },
    Logo: {
        width: 50,
        height: 50,
    },
    Logoimage:{
        height:80,
        width:80,
        marginHorizontal:'auto',
        marginTop:80,
    },
    LogoText: {
        fontSize: 18,
        color: "#222",
        fontWeight: 'bold',
        textAlign: 'center',
        marginTop: 5,
        paddingLeft: 3,
    },
    content: {
        paddingHorizontal: 30,
        justifyContent: 'center',
        flex: 1,
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        color: "#268",
        textAlign: 'center',
        marginBottom: 20
    },
    inputcontainer: {
        alignItems: 'center',
        flexDirection: 'row',
        height: 50,
        marginBottom: 15,
        backgroundColor: "#eee",
        borderRadius: 5,
        paddingHorizontal:20,

    },
    username: {
        flex: 1,
        fontSize: 17,
        marginLeft: 11,
    },
    passwordcontainer: {
        alignItems: 'center',
        flexDirection: 'row',
        height: 50,
        backgroundColor: "#eee",
        borderRadius: 8,
        paddingHorizontal:20,
    },
    password: {
        flex: 1,
        fontSize: 17,
        marginLeft: 11,
    },
    forgetPassword: {
        alignSelf: 'flex-end',
        paddingTop: 5,

    },
    forget: {
        fontWeight: 500,
        color: "blue",
    },
    SignButton: {
        alignItems: 'center',
        backgroundColor: "#007AFF",
        borderRadius: 8,
        marginTop: 10,
        height: 50,
        justifyContent: 'center'
    },
    SignInText: {
        fontSize: 20,
        fontWeight: 'bold',
        color:"#fff",
    },
    dividerContainer: {
        flexDirection: 'row',
        marginTop:50,
        justifyContent:"center",
        alignItems:'center',
        gap:8
    },
    line: {
        width: 150,
        borderWidth: 1,
    },
    orText: {
        fontSize: 15,
        marginTop:15,
    },
    socialcontainer: {
        flexDirection:'row',
        marginHorizontal: 120,
        marginTop:30

    },


})