import { Image } from 'expo-image';
import {Platform, StyleSheet, View} from 'react-native';
import CityList from "../../components/CityList/CityList"

import { HelloWave } from '@/components/hello-wave';
import ParallaxScrollView from '@/components/parallax-scroll-view';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Link } from 'expo-router';
import {useEffect, useState} from "react";

export default function Home() {
  const [cityList, setCityList] = useState([]);
  const [term, setTerm] = useState("");

  useEffect(() => {
    async function loadCity() {
        if (term.length>0) {
            let result = await fetch("https://geocoding-api.open-meteo.com/v1/search?name=" + term);
            let data = await result.json();
            if(data.results) {
                setCityList(data.results);
            }
        }
    }
    loadCity();
  }, [term]);

  return (
      <View>
        <CityList cityList={cityList} onSearch={(value:string) => setTerm(value)} />
      </View>
  )
}

const styles = StyleSheet.create({
  titleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  stepContainer: {
    gap: 8,
    marginBottom: 8,
  },
  reactLogo: {
    height: 178,
    width: 290,
    bottom: 0,
    left: 0,
    position: 'absolute',
  },
});
