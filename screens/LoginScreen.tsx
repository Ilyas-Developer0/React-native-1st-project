import { View, Text,TextInput,Button } from 'react-native'
import React from 'react'
import { useNavigation } from '@react-navigation/native'
import { Ionicons } from '@expo/vector-icons';
import CustomButton from '../components/CustomButton'
import CustomizeForm from 'components/CustomizeForm';

const LoginScreen = () => {
  const Navigation: any = useNavigation()
  return (
    <View className='flex justify-around items-center w-full h-full px-4'>
        <View className='w-full'>
          <CustomizeForm label="Enter Your Email" placeholder="Enter your email" 
           />
        </View>
    
       <View className="w-full">

         <CustomizeForm label="Enter Your Password" placeholder="Enter your password" password={true} />
       </View>

       <View className="w-full">
        <CustomButton title="Login" backgroundColor="#EC7310" color="white" onPress={() => Navigation.navigate('Choose your Favorite Genre')} />
       </View>
       <View className='flex items-center justify-center gap-4  w-full'>
         <Text>_________Or Login With_______</Text>
         <View className='flex-row gap-4'>
         <Ionicons name="logo-google" size={20} color="#4285F4" onPress={() => Navigation.navigate('Register')} />
         <Ionicons name="logo-facebook" size={20} color="#1877F2" onPress={() => Navigation.navigate('Register')} />
         <Ionicons name="logo-apple" size={20} color="#000000" onPress={() => Navigation.navigate('Register')} />
         </View>
       </View>
       <View className='mb-4'>
               <Text  onPress={() => Navigation.navigate('Home')}>SKIP</Text>
             </View>

      </View>
  )
}

export default LoginScreen