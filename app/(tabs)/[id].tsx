import { createAsyncStorage } from '@react-native-async-storage/async-storage';
import { useLocalSearchParams } from "expo-router";
import {StarOff , Star } from "lucide-react-native";
import { useEffect, useState } from "react";
import { weatherMap } from "./weatherConfig";
import {Pressable, StyleSheet, Text, View, Image, ScrollView} from "react-native";
import {waitFor} from "expo-router/build/testing-library";

export default function Detail({ }) {
    const { id } = useLocalSearchParams();
    const [city, setCity] = useState<any>({});
    const [weater, setWeather] = useState<any>({})
    const [isFav, setIsFav] = useState(false);

    useEffect(() => {
        async function loadCity() {
            let CitiResult = await fetch("https://geocoding-api.open-meteo.com/v1/get?id=" + id);
            let City = await CitiResult.json();
            setCity(City);
        }
        loadCity();
    }, [id]);

    useEffect(() => {
        async function loadWeather() {
            if (city.latitude) {
                let WeatherResult = await fetch("https://api.open-meteo.com/v1/forecast?latitude=" + city.latitude +"&longitude=" + city.longitude + "&daily=weathercode,rain_sum,precipitation_sum,temperature_2m_max,temperature_2m_min&current_weather=true");
                let Weather = await WeatherResult.json();
                setWeather(Weather);
                console.log(weater)
            }
        }
        loadWeather();
    }, [city, id]); // <-- dependance , attend d'avoir une valeure pour lancer le second fetch

    useEffect(() => {
        async function checkFavorite() {
            const storage = createAsyncStorage("favorite");
            const result = await storage.getItem('favorite');
            const favList = result ? JSON.parse(result) : [];
            for (let fav of favList) {
                if (fav.id === city.id) {
                    setIsFav(false);
                    return;
                }
                setIsFav(true)
            }
        }
        checkFavorite();
    },[city.id, id])

    const handleToggleFav = async () => {
        const storage = createAsyncStorage("favorite");
        const result = await storage.getItem('favorite');
        const favList = result ? JSON.parse(result) : [];
        if (isFav) {
            let newFavList = [];
            for (let fav of favList) {
                if (fav.id !== city.id) {
                    newFavList.push(fav);
                }
            }
            await storage.setItem('favorites', JSON.stringify(newFavList));
            setIsFav(false);
        } else {
            favList.push(city);
            await storage.setItem('favorites', JSON.stringify(favList));
            setIsFav(true);
        }

    }

    return (
        <View>
            <Pressable style={isFav?styles.removeFav:styles.addFav} onPress={handleToggleFav}>
                {!isFav &&
                    <Text style={styles.addFavText}>
                        add to favorites <Star />
                    </Text>
                }
                {isFav &&
                    <Text style={styles.addFavText}>
                        remove from favorites <StarOff />
                    </Text>
                }
            </Pressable>
            <View style={styles.data}>
                <view>
                    <Text style={styles.label}>
                        Country:
                    </Text>
                    <Text style={styles.value}>
                        {city.country}
                    </Text>
                </view>
                <view>
                    <Text style={styles.label}>
                        City:
                    </Text>
                    <Text style={styles.value}>
                        {city.name}
                    </Text>
                </view>
                <view>
                    <Text style={styles.label}>
                        Timezone:
                    </Text>
                    <Text style={styles.value}>
                        {city.timezone}
                    </Text>
                </view>
                {weater.current_weather && (  // <-- ne charge pas le block de view si weather est undefined
                    <View style={styles.data}>
                        <Text style={styles.label}>Current Temperature:</Text>
                        <Text style={styles.value}>{weater.current_weather.temperature}°C</Text>

                        <Text style={[styles.label, { marginTop: 10 }]}>Wind Speed:</Text>
                        <Text style={styles.value}>{weater.current_weather.windspeed} km/h</Text>

                        <Text style={[styles.label]}>7-Day Forecast(min/max temp):</Text>
                        {weater.daily.time.map((date: string, index: number) => ( // <-- map sur tout les elements dy tableau
                            <ScrollView key={date} style={styles.data}>
                                <Text style={styles.value}>{date}</Text>
                                <text style={styles.value}>
                                    precipitation: {weater.daily.rain_sum[index]}mm
                                </text>

                                <View style={styles.data}>
                                    <Text style={styles.value}>
                                        {weater.daily.temperature_2m_max[index]}° / {weater.daily.temperature_2m_min[index]}°
                                    </Text>
                                    <Image
                                        source={{ uri: weatherMap[weater.current_weather.weathercode].day.image }}
                                        style={{ width: 50, height: 50 }}
                                    />
                                    <Text style={styles.value}>
                                        {weatherMap[weater.current_weather.weathercode].day.description}
                                    </Text>
                                </View>

                            </ScrollView>
                        ))}
                    </View>
                )}
            </View>
        </View>
    )
}

const styles = StyleSheet.create({
    data: {
        color: "white",
        padding: 15
    },
    name: {
        fontWeight: "bold",
        fontSize: 24
    },
    label: {
        color: "white",
        fontWeight: 600,
        fontSize: 26
    },

    value: {
        fontSize: 22,
        color: "white"

    },
    addFav: {
        backgroundColor: "#1565c0",

        padding: 8,
        margin: 15,
        flexDirection: "row",
        justifyContent: "center",
        gap: 10,
        borderRadius: 10
    },
    removeFav: {
        backgroundColor: "red",

        padding: 8,
        margin: 15,
        flexDirection: "row",
        justifyContent: "center",
        gap: 10,
        borderRadius: 10
    },
    addFavText: {
        color: "white",
        alignItems: "center",
        justifyContent: "center",
    }
})