import { StyleSheet, ImageBackground, View } from 'react-native'
import React from 'react'

const BackgroundImage = ({children}) => {
  return (

    <View style={styles.container}>
        <ImageBackground
        source={require('../../assets/images/Pattern.png')}
        style={styles.background}
        resizeMode="cover" 
        >
        {children}
        </ImageBackground>
    </View>
  )
}

export default BackgroundImage

const styles = StyleSheet.create({
    background: {
    flex: 1,           
    justifyContent: 'center',
    alignItems: 'center',
  },
  container: {
    flex: 1,
    backgroundColor: "#fff"
  }
})