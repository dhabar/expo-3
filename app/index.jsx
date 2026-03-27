import { StyleSheet, Text, View } from 'react-native'
import { useEffect } from 'react'
import { useRouter } from 'expo-router'
import AsyncStorage from '@react-native-async-storage/async-storage'

const Index = () => {

  const router = useRouter()

  useEffect(() => {
  const check = async () => {
  const seen =  await AsyncStorage.getItem("hasSeenOnboarding")
    setTimeout( () => {
      if (seen === 'true') {
        router.replace("/(tabs)/")
      } else {
        router.replace("/Onboarding")
      }
      
    }, 2000);
  }
    check()

  }, [])
  

  return (
    <View style={styles.container}>
      <Text style={{ fontSize: 24, fontWeight: "bold", color: "white" }}>
        PUDIGO
      </Text>
    </View>
  )
}

export default Index

const styles = StyleSheet.create({
  container:{
    flex:1,
    justifyContent:'center',
    alignItems:'center',
    backgroundColor:"black"
  }
})