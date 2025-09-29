import { StyleSheet, Text, TouchableOpacity, } from 'react-native'
import React from 'react'
import { LinearGradient } from 'expo-linear-gradient'

const Button = ({text,height,fontSize, width, onPress}) => {
  return (
    <LinearGradient
        colors={['#53E88B', '#15BE77']}
        style={{borderRadius:15}}
      >
    <TouchableOpacity
      style={[
        styles.button,
        { width: width,
          height: height,
        },
      ]}
      onPress={onPress}
    >
      
        <Text style={{ color: "#fff", fontSize: fontSize, fontWeight: "bold"}}>
          {text}
        </Text>
      
    </TouchableOpacity>
    </LinearGradient>
  )
}

export default Button

const styles = StyleSheet.create({
    button:{
        borderRadius: 15,
        paddingVertical: 8,
        paddingHorizontal: 20,
        justifyContent: "center",
        alignItems:"center",
    },
})