import { Image, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
export default function OpayLogin() {
    return (
        <View style={styles.container}>
            <Image source={require('../../src/assets/images/OpayLogo.png')}
                style={styles.Opay} />
            <Image source={require('../../src/assets/images/young.jpg')}
                style={styles.Image} />
            <Text style={styles.ImageText}>VICTOR(805****537)</Text>

            {/* User Passwor*/}
            <View style={styles.passwordContainer}>
                <TextInput style={styles.password}
                    placeholder='Enter 6-digit Password'
                    placeholderTextColor={"#030303"}
                    secureTextEntry
                    keyboardType='number-pad'
                    
                />
                
            </View>

            {/* Forget Password */}
            <TouchableOpacity activeOpacity={0.6} style={styles.forget}>
                <Text style={styles.forgetText}>Forgot...ssword?</Text>
            </TouchableOpacity>

            {/* Log in Button*/}

            <TouchableOpacity style={styles.Logincontainer}>
                <Text style={styles.LoginText}>Log in</Text>
            </TouchableOpacity>

            <View style={styles.dividerContainer}>
                <Text style={styles.switchAcc}>Switch Account</Text>
                <View style={styles.Line}/>
                <Text style={styles.LoginWith}>Login With FingerPrint</Text>
            </View>
        </View>
    )
}
const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#393535",
    },
    Opay: {
        width: 120,
        height: 40,
        marginHorizontal: "auto",
        marginTop: 50
    },
    Image: {
        width: 50,
        height: 50,
        marginHorizontal: "auto",
        marginTop: 30,
        borderRadius: 30
    },
    ImageText: {
        fontSize: 20,
        color: "#fff",
        marginTop: 20,
        textAlign: 'center'
    },
    passwordContainer: {
        marginTop: 20,
        paddingHorizontal: 20,
        borderRadius: 10,
        backgroundColor: "#fff",
        marginHorizontal: 20,
    },
    password: {
        fontSize: 18,
        height: 50,
    },
    forget: {
        alignSelf: 'flex-end',
        paddingTop: 12,
        marginRight: 30
    },
    forgetText: {
        fontWeight: 600,
        color: "#194d33",
    
    },
    Logincontainer: {
        borderRadius: 20,
        backgroundColor: "#194d33",
        marginTop: 40,
        marginHorizontal: 50,
        alignItems: 'center',
        justifyContent: 'center',
        height: 50
    },
    LoginText: {
        fontSize: 15,
        color: "black",
    },
    dividerContainer: {
        flexDirection: 'row',
        marginTop: 80,
        alignItems: 'center',
        justifyContent: 'center',
        gap: 12,
    },
    Line: {
        width: 2,
        borderWidth: 1,
        borderColor: "#4a4a4a",
        height:10,

    },

    switchAcc: {
        fontSize: 15,
        color: "#194d33"
    },
    LoginWith: {
        fontSize: 15,
        color: "#194d33",
    },
})