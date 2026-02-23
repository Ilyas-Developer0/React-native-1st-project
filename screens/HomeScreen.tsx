import React from 'react'
import { View, Text, Image,  } from 'react-native'
import { useNavigation } from '@react-navigation/native'
import CustomButton from '../components/CustomButton'
const HomeScreen = () => {
  const navigation: any = useNavigation()
  return (
    <View className="h-full w-full justify-around   items-center">
      <View className="flex justify-center items-center">
        <Text className="font-sans text-4xl font-bold">Read IT</Text>
        <Image source={require('../assets/book.png')} className="h-64 w-48" />
      </View>


      <View className='flex items-center justify-center'>
        <Text className="font-bold text-3xl">Hi Nice To Meet You!</Text>
        <Text>
          Register in our application, or log in if an account already exists
        </Text>
      </View>

      <View className='flex-col gap-4 justify-between w-[80%]'>
       <CustomButton title="Login" backgroundColor="lightgray" color="#000000" 
       onPress={() => navigation.navigate('Back')} />
       <CustomButton title="Register" backgroundColor="#EC7310" color="white" onPress={() => navigation.navigate('Register')} />
        
      </View>
      <View className='mb-4'>
        <Text  onPress={() => navigation.navigate('Home')}>SKIP</Text>

      </View>


    
    </View>
  )
}

export default HomeScreen