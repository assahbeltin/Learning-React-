import { SafeAreaView } from "react-native-safe-area-context";
import { Image, StyleSheet, Text, TouchableOpacity, ScrollView } from 'react-native';
import Welcome from "../components/welcome";
import download from '../../assets/images/download.png';

export default function Explore() {
  const style = {
    image: {
      width: "90%",
      height: 200,
      alignSelf: "center",
      marginTop: 15,
      borderRadius: 10,
    },
    button: {
      backgroundColor: "#4274D9",
      padding: 10,
      width: 150,
      marginTop: 10,
      marginLeft: 20,
      borderRadius: 50,
    }
  }

  return (
    <ScrollView>
      <SafeAreaView>
        <Welcome pageName="Explore" />
        <Image source={download} style={style.image} />
        <TouchableOpacity style={style.button}>
          <Text style={{ alignSelf: "center", fontWeight: "600", color: "red" }}>Explore More</Text>
        </TouchableOpacity>
      </SafeAreaView>
    </ScrollView>
  )
}