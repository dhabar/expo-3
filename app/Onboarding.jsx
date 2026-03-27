import { MaterialIcons } from '@expo/vector-icons'
import { useRouter } from 'expo-router'
import { StatusBar } from 'expo-status-bar'
import { StyleSheet, Text, View, Image, TouchableOpacity } from 'react-native'
import OnboardingSwiper from 'react-native-onboarding-swiper'

const Onboarding = () => {

  const router = useRouter()

  const handleDone = async () => {
    await AsyncStorage.setItem("hasSeenOnboarding", "true")
    router.replace('/(tabs)/')
  }

  const DoneButton = (props) => {
    return (
      <TouchableOpacity {...props} style={{ marginRight: 15 }}>
        <Text style={{ fontSize: 16, fontWeight: "bold" }}>Done</Text>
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
        containerStyles={{ padding: 20 }}

        pages={[
          {
            backgroundColor: '#A2D2FF',
            image: <MaterialIcons name="search" size={64} color="#333" />,
            title: "Discover Great Products",
            subtitle: "Browse thousands of products from many categories.",
          },
          {
            backgroundColor: '#B7E4C7',
            image: <View><Text>Cart</Text></View>,
            title: "Add Items to Your Cart",
            subtitle: "Save products you love and manage them easily.",
          },
          {
            backgroundColor: '#FFD6A5',
            image: <View><Text>Delivery</Text></View>,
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
  }
})