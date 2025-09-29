import { useRouter } from "expo-router"
import { useEffect } from 'react'
import { Image, StyleSheet, View } from 'react-native'
import BackgroundImage from "../components/ui/image-background"

const SplashScreen = () => {
  const router = useRouter()

  useEffect(()=>{
    setTimeout(()=>{
      router.push("/(onboarding)/onboard")
    }, 2000)
  },[])

  return (
    <BackgroundImage>
    <View style={styles.container}>
            <Image 
                style={styles.logo}
                resizeMode="contain"
                source={require('../assets/images/Logo.png')} 
            />
     </View>
    </BackgroundImage> 
  )
}

export default SplashScreen

const styles = StyleSheet.create({
    container:{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
    },
    logo: {
        width: 150,
        height: 150,        
    },

})
