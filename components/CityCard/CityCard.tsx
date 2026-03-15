import {Pressable,View, Text, Image, StyleSheet} from "react-native";
import {router} from "expo-router";

export default function CityCard({ city }: { city: any }) {
    return (
        <Pressable style={styles.card} onPress={() => router.push({
            pathname: "/[id]",
            params: { id: String(city.id) }
        })}>

            <View>
                <Text style={styles.name}>{city.name}</Text>
                <Text style={styles.university}>timezone: {city.timezone}</Text>
                <Text style={styles.email}>country: {city.country_code}</Text>
                <Text style={styles.email}>latitude: {city.latitude}</Text>
                <Text style={styles.email}>longitude: {city.longitude}</Text>
            </View>
        </Pressable>
    );
}

const styles = StyleSheet.create({
    card: {
        borderWidth: 2,
        borderColor: "#f0f0f0",
        borderRadius: 8,
        color: "white",
        flexDirection: "row",
        gap: 10,
        padding: 8
    },
    name: {
        fontSize: 25,
        color: "gold",
        fontWeight: "bold"
    },
    university: {
        fontStyle: "italic"
    },
    email: {
        color: "white",
        fontSize: 19
    }
})