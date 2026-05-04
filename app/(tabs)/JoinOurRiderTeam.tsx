import FontAwesome6 from '@expo/vector-icons/FontAwesome6';
import Fontisto from '@expo/vector-icons/Fontisto';
import Ionicons from '@expo/vector-icons/Ionicons';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
export default function JionOurRiderTeam() {
    return (
        <SafeAreaProvider>
            <SafeAreaView style={styles.container}>
                <ScrollView
                    style={styles.page}>
                    <View style={styles.iconImage}
                    >
                        <FontAwesome6 name="car" size={35} color="white"
                        />
                    </View>
                    <Text style={styles.title}>Join Our Rider Team</Text>


                    <Text style={styles.subtitle}> Full Name</Text>
                    <View style={styles.spotifycontainer}>
                        <FontAwesome6 name="user" size={24} color="black" />
                        <TextInput style={styles.spotify}
                            placeholder="Enter your full name"
                            placeholderTextColor={"black"}
                        />

                    </View>

                    <Text style={styles.subtitle}> Email Address</Text>
                    <View style={styles.spotifycontainer}>
                        <Fontisto name="email" size={24} color="black" />
                        <TextInput style={styles.spotify}
                            placeholder="Enter your email"
                            placeholderTextColor={"black"}
                        />

                    </View>



                    <Text style={styles.subtitle}> Phone Number</Text>
                    <View style={styles.spotifycontainer}>
                        <Ionicons name="phone-portrait-outline" size={24} color="black"/>
                        <TextInput style={styles.spotify}
                            placeholder="Enter your phone number"
                            placeholderTextColor={"black"}
                        />
                    </View>

                    <Text style={styles.subtitle}> Password</Text>
                    <View style={styles.spotifycontainer}>
                        <MaterialIcons name="lock" size={24} color="black" />
                        <TextInput style={styles.spotify}
                            placeholder="Create password"
                            placeholderTextColor={"black"}
                        />
                    </View>

                    <Text style={styles.subtitle}> Date of Birth</Text>
                    <View style={styles.spotifycontainer}>
                        <Fontisto name="date" size={24} color="black"/>
                        <TextInput style={styles.spotify}
                            placeholder="DD/MM/YYYY"
                            placeholderTextColor={"black"}
                        />
                    </View>

                    <Text style={styles.subtitle}> Vehicle Type</Text>
                    <View style={styles.spotifycontainer}>
                        <FontAwesome6 name="car-rear" size={24} color="black" />
                        <TextInput style={styles.spotify}
                            placeholder="Select vehicle type"
                            placeholderTextColor={"black"}
                        />
                    </View>

                    <View style={styles.SignButton}>
                        <TouchableOpacity>
                            <Text style={styles.SignInText}>Next</Text>
                        </TouchableOpacity>
                    </View>
                </ScrollView>
            </SafeAreaView>
        </SafeAreaProvider>
    )
}
const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "black",
        justifyContent: 'center',
        alignItems: "stretch",


    },
    page: {
        backgroundColor: '#fff',
    },
    iconImage: {
        width: 70,
        height: 70,
        marginHorizontal: "auto",
        marginTop: 40,
        backgroundColor: "#0e300f",
        justifyContent: "center",
        alignItems: "center",
        borderRadius: 8,
    },
    title: {
        fontSize: 20,
        fontWeight: 'bold',
        color: "black",
        marginTop: 28,
        marginHorizontal: "auto"
    },


    subtitle: {
        fontSize: 18,
        color: "black",
        marginHorizontal: 30,
        marginTop: 20,


    },
    spotifycontainer: {
        backgroundColor: "#f3f5f7",
        borderRadius: 10,
        height: 50,
        marginTop: 10,
        marginHorizontal: 25,
        flexDirection: 'row',
        justifyContent:"center",
        alignItems:"center",
        paddingHorizontal:20

    },
    spotify: {
        flex: 1,
        marginLeft: 23,
        fontSize: 18

    },
    SignButton: {
        alignItems: 'center',
        backgroundColor: "#0e300f",
        borderRadius: 8,
        marginTop: 20,
        height: 50,
        justifyContent: 'center',
        marginHorizontal: 25
    },
    SignInText: {
        fontSize: 20,
        fontWeight: 'bold',
        color: "#fff",
    },
  
    
})