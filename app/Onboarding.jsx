import { MaterialIcons } from '@expo/vector-icons'
import { useRouter } from 'expo-router'
import { StatusBar } from 'expo-status-bar'
import { StyleSheet, Text, View, Image, TouchableOpacity } from 'react-native'
import OnboardingSwiper from 'react-native-onboarding-swiper'
import AsyncStorage from '@react-native-async-storage/async-storage'

const Onboarding = () => {

  const router = useRouter()

  const handleDone = async () => {
    await AsyncStorage.setItem("hasSeenOnboarding", "true")
    router.replace('/(tabs)/')
  }

  const DoneButton = (props) => {
    return (
      <TouchableOpacity {...props} style={{ marginRight: 15 }}>
        <Text style={{ fontSize: 18, fontWeight: "bold" }}>Done</Text>
      </TouchableOpacity>
    )
  }


  return (
    <View style={styles.container}>
      <StatusBar style="auto" />
      <OnboardingSwiper
        onDone={handleDone}
        onSkip={handleDone}
        DoneButtonComponent={DoneButton}
        

        pages={[
          {
            backgroundColor: '#667eea',
            image: <Image source={require('../assets/prod.png')} style={styles.image} />,
            title: "Discover Great Products",
            subtitle: "Browse thousands of products from many categories.",
          },
          {
            backgroundColor: '#4facfe',
            image: <Image source={require('../assets/cart.png')} style={styles.image} />,
            title: "Add Items to Your Cart",
            subtitle: "Save products you love and manage them easily.",
          },
          {
            backgroundColor: '#ff9a9e',
            image: <Image source={require('../assets/delivery.png')} style={styles.image} />,
            title: "Fast & Reliable Delivery",
            subtitle: "Get your orders delivered quickly to your door.",
          }
        ]}
      />

    </View>
  )
}

export default Onboarding

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  image: {
    width: 200,
    height: 200 
  }
})