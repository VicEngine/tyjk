import AntDesign from '@expo/vector-icons/AntDesign';
import Entypo from '@expo/vector-icons/Entypo';
import Iconicons from '@expo/vector-icons/Ionicons';
import { Tabs } from 'expo-router';

export default function TabLayout() {
    return (
        <Tabs
            screenOptions={{
                tabBarActiveTintColor: '#ffd33d',
                headerStyle: {
                    backgroundColor: '#25292e',
                },
                headerShadowVisible: false,
                headerTintColor: '#fff',
                tabBarStyle: {
                    backgroundColor: '#25292e',
                },
            }}
        >
            <Tabs.Screen
                name="index"
                options={{
                    title: 'Home',
                    headerShown: false,
                    tabBarIcon: ({ color, focused }) => (
                        <Iconicons name={focused ? 'home-sharp' : 'home-outline'} color={color} size={24} />
                    ),
                }}
            />
            <Tabs.Screen
                name="LoginScreen"
                options={{
                    title: 'Login',
                    headerShown: false,
                    tabBarIcon: ({ color, focused }) => (
                        <AntDesign name="login" size={24} color="black" />
                    ),
                }} />

            <Tabs.Screen
                name="V_LUXLoginScreen"
                options={{
                    title: 'V_LUXLogin',
                    headerShown: false,
                    tabBarIcon: ({ color, focused }) => (
                        <Entypo name="login" size={24} color="black" />
                    ),
                }} />

            <Tabs.Screen
                name="OpayLoginScreen"
                options={{
                    title: 'opay',
                    headerShown: false,
                    tabBarIcon: ({ color, focused, }) => (
                        <Entypo name="login" size={24} color="black" />
                    ),
                }} />

            <Tabs.Screen
                name="JionOurRiderTeam"
                options={{
                    title: 'Rider',
                    headerShown: false,
                    tabBarIcon: ({ color, focused, }) => (
                        <Entypo name="login" size={24} color="black" />
                    ),
                }} />

            <Tabs.Screen
                name="about"
                options={{
                    title: 'About',
                    headerShown: false,
                    tabBarIcon: ({ color, focused }) => (
                        <Iconicons name={focused ? 'information-circle' : 'information-circle-outline'} color={color} size={24} />
                    ),
                }} />

        </Tabs>
    );
}