import { StyleSheet, Text, View } from 'react-native';

export default function AboutScreen() {
    return (
        <View style={styles.container}>
            <Text style={{fontSize: 30, fontWeight:"bold",color:"red",margin:10,}}>Clothing Products</Text>
<Text style={styles.text}>Tops: Shirts, T-shirts, Hoodies</Text>
<Text style={styles.text1}>Bottoms Jeans, Trousers, Shorts
Outerwear (jackets, coats)
Underwear & loungewear
✔️ Accessories:
Bags, belts, hats
Shoes and sneakers
Sunglasses, watches
✔️ Special Features:
Different sizes (inclusive sizing)
Seasonal collections (summer/winter)
Sustainable or eco-friendly options</Text>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
       backgroundColor: '#25292e',
       justifyContent: 'center',
       alignItems: 'center',
    },
    text: {
        color: '#fff',
        marginBottom:15,
        fontSize:18,
    },
     text1: {
        color: '#fff',
        marginHorizontal:30,
        fontSize:15,
     },
    
});