import { StyleSheet, Text, View } from 'react-native'
import React from 'react'

const index = () => {
  return (
    <View style={styles.cont}>
      <Text>hi</Text>
    </View>
  )
}

export default index

const styles = StyleSheet.create({
  cont:{
    flex:1,
    justifyContent:'center',
    alignItems:'center'
  }
})