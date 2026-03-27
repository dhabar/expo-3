import { StyleSheet } from 'react-native'
import '../global.css'
import {  Stack } from 'expo-router'

const layout = () => {
  return (
    <Stack screenOptions={{headerShown:false}}/>
  )
}

export default layout

const styles = StyleSheet.create({})