import { StyleSheet, Text, View,Image, } from 'react-native'
import React, { useState } from 'react'
import Spacer from '../../components/ui/spacer'
import Button from '../../components/ui/button'

const Onboard = () => {
    const [nextScreen, setNextScreen] = useState(true)

  return (
    <View style={styles.container}>

        {/* <Spacer height={30}/> */}
        <View>
            {nextScreen? 
                <Image
                    style={{height:434.22}}
                    resizeMode="contain"
                    source={require('../../assets/images/Illustartion.png')} 
                />

                : <Image
                     style={{height:434.22}}
                    resizeMode="contain"
                    source={require('../../assets/images/Illustration.png')} 
                />
            }
        </View>

        
        <View style={[{ padding:10, height:122, alignItems:"center"},  nextScreen ? {width: 244,}: {width: 348,}]}>
            <Spacer height={20}/>
            <Text style={{textAlign:"center", fontSize: 22, color: "#09051C", fontWeight: "bold"}}>
               {nextScreen? "Find your  Comfort Food here" 
                : "Food Ninja is Where Your Comfort Food Lives"
               }
            </Text>
            <Spacer height={10}/>
            <Text style={{textAlign:"center", fontSize: 12, width:244}}>
               {nextScreen? "Here You Can find a chef or dish for every taste and color. Enjoy!" 
                : "Enjoy a fast and smooth food delivery at your doorstep"
               }
            </Text>
        </View>

        <Spacer height={30}/>
        <Button 
            text="Next" 
            width={157} 
            height={57}
            fontSize={16}
            onPress={()=>{setNextScreen(prev =>( 
                !prev))}
            }
        />

    </View>


  )
}

export default Onboard

const styles = StyleSheet.create({
    container:{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
    },
})