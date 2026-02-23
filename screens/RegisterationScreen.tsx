import { View, Text, TextInput, Button } from 'react-native'
import { useNavigation } from '@react-navigation/native'
import React from 'react'
import CustomizeForm from 'components/CustomizeForm'
import CustomButton from '../components/CustomButton'
const RegisterationScreen = () => {
  const Navigation: any = useNavigation()
  return (
    <View  className=' flex justify-around items-start w-full h-full px-4'>
      <View className='w-full'>
        <CustomizeForm label="Enter Your Name" placeholder="Enter your name or email" />
        </View>
        <View className='w-full'>
          <CustomizeForm label ="Enter Your Email" placeholder="Enter your email" />
        </View>
          <View className='w-full'>
          <CustomizeForm label="Enter Your Password" placeholder="Enter your password" password={true} />
        </View>

        <View className='w-full'>
          <CustomizeForm label="Confirm Your Password" placeholder="Confirm your password" password={true} />
        </View>

        <View className='w-full'>
          <CustomButton title="Register" backgroundColor="#EC7310" color="white" onPress={() => Navigation.navigate('Choose your Favorite Genre')} />

        </View>
        <View className='w-full h-4 mb-4'>
          <Text className="text-center" onPress={() => Navigation.navigate('Home')}>SKIP</Text>
        </View>
    </View>
  )
}

export default RegisterationScreen