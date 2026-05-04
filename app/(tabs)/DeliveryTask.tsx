import EvilIcons from '@expo/vector-icons/EvilIcons';
import { FlatList, Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';

export default function DeliveryTask() {
    const details = ["All", "Today", "This Week", "This Month"]

    return (
        <SafeAreaProvider>
            <SafeAreaView style={styles.container}>
                <View style={styles.Taskscontainer}>
                <View>
                    <Text style={styles.Tasks}>Delivert Tasks</Text>
                </View>
                    <View style={styles.iconImage}>
                        <EvilIcons name="bell" size={24} color="black" />
                        <Image source={require("../../src/assets/images/vic.png")}
                style={styles.image}/>
                    </View>
                </View>
                <View style={styles.ordercontainer}>
                    <TouchableOpacity style={styles.newOrders}>
                        <Text style={styles.title}> New Orders</Text>
                    </TouchableOpacity>

                    <TouchableOpacity style={styles.orderHistory}>
                        <Text style={styles.title}> Order History</Text>
                    </TouchableOpacity>
                </View>
                <View>
                    <FlatList
                        data={details}
                        renderItem={({ item }) => (
                            <TouchableOpacity style={{
                                backgroundColor: "#a222", borderRadius: 5, width: 80, height: 50, alignItems: "center", justifyContent: "center", marginRight: 40,
                                marginTop: 30,
                            }}>
                                <Text>{item}</Text>
                            </TouchableOpacity>
                        )}
                        keyExtractor={(index) => index.toString()}
                        horizontal={true}
                    />
                </View>
            </SafeAreaView>
        </SafeAreaProvider>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#fff",
        padding:20,
        gap:30,

    },
    Taskscontainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: "center",
   
    },
    Tasks: {
        fontSize: 30,
        fontWeight: '500',
    },

    image:{
    width:50,
    height:50,
    borderRadius:15,
    },

    ordercontainer: {
        backgroundColor: '#938e8e',
        flexDirection: 'row',
        height: 40, width: 350,
        justifyContent: "center",
        alignItems: "center",
        borderRadius: 5,
        marginTop: 40,
    },

    newOrders: {
        width: 170,
        height: 30,
        borderRadius: 5,
        backgroundColor: "#e7d3d3",
        justifyContent: 'center',
        alignItems: "center",
    },

    title: {
        fontSize: 20,
    },
iconImage:{

},
    orderHistory: {
        width: 170,
        height: 30,
        alignItems: "center",
        backgroundColor: "#044e35",
        borderRadius: 5,
        justifyContent: "center"
    },
})