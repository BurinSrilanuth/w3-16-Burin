import { View, Text, Button, StyleSheet, TextInput } from "react-native";
import { useState } from "react";

export default function Square(){
    // พ.ทสี่เหลื่ยม = กว้าง * ยาว
    // output    = input * input
    // 50        = 5 * 10
    const [width, setWidth] = useState(0)
    const [lenght, setlenght] = useState(0)
    const [area, setarea] = useState(0)

    return(
        <View style={styles.container}>
            <Text style={styles.mainTitle}>คำนวณพื้นที่สี่เหลื่ยม</Text>
            {/* <Button title="กลับหน้าแรก" /> */}

            <TextInput 
            style={styles.textInput} 
            placeholder="กรอกความกว้าง"
            value={width.toString()}
            onChangeText={(w) => setWidth(Number(w))}
            />

            <TextInput style={styles.textInput} placeholder="กรอกความยาว"/>

            <Button title="คำนวณ" />
        </View>
    )
}

const styles = StyleSheet.create({
    container:{
        flex: 1,
        backgroundColor:"lightsalmon",
        justifyContent: "center",
        alignItems: "center",
        gap: 20
    },
    mainTitle:{
        fontSize:20,
        fontWeight: "700"
    },
    textInput:{
        borderWidth: 1,
        width: "80%",
        borderColor:"skyblue"
    }
})