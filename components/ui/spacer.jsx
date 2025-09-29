import { StyleSheet, View } from 'react-native'
import React from 'react'

const Spacer = ({height}) => {
  return (
    <View style={[ styles.spacer, {marginVertical: height}]}/>
  )
}

export default Spacer

const styles = StyleSheet.create({
    spacer: {
        marginVertical: 20, 
        width: "100%",
    }
})