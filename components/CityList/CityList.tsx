import { CircleX } from "lucide-react-native";
import { useRef } from "react";
import { ScrollView, StyleSheet, TextInput, View } from "react-native";
import CityCard from "../CityCard/CityCard";

export default function CityList({ cityList, onSearch }: { cityList: any[], onSearch: Function }) {
    const inputRef = useRef<TextInput>(null);

    const handleClear = () => {
        if (!inputRef.current) {
            return;
        }
        inputRef.current.clear();
        onSearch("");
    }
    return (
        <View style={styles.cityList}>
            <View style={styles.searchBar}>
                <TextInput ref={inputRef} style={styles.searchField} onChangeText={(value) => onSearch(value)} />
                <CircleX onPress={handleClear} />
            </View>
            <ScrollView>
                <View style={styles.userScrollList}>
                    {cityList.map(city => <CityCard city={city} key={"city-" + city.id}/>)}
                </View>
            </ScrollView>
        </View>
    )
}

const styles = StyleSheet.create({
    cityList: {
        width: "100%",
        padding: 15
    },
    userScrollList: {
        gap: 5,
        marginTop: 8
    },
    searchBar: {
        flexDirection: "row",
        width: "100%",
        padding: 8,
        borderColor: "#fff080",
        backgroundColor: "#303030",
        borderRadius: 8,
        borderWidth: 1,
        alignItems: "center"
    },
    searchField: {
        width: "90%",
        color: "white"
    }
})