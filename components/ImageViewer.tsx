import { Image } from 'expo-image';
import { StyleSheet } from 'react-native';

type Props = {
    imgSource: 'ImageSourcePropType';
};
export default function ImageViewer({ imgSource }: Props) {
    return <Image source={imgSource} style={styles.image} />;
} 

const styles = StyleSheet.create({
    image:{
        width: 380,
        height: 450,
        borderRadius: 18,
    },
});