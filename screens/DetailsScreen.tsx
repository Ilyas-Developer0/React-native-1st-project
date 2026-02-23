import { View, Text, Button, ScrollView, SafeAreaView } from 'react-native'
import { useNavigation } from '@react-navigation/native'
import React from 'react'
import { SearchBar } from 'react-native-screens'
import FavoriteGenere from 'components/FavoriteGenere'
import CustomButton from 'components/CustomButton'

const DetailsScreen = () => {
  const Navigation: any = useNavigation()
  const genere =[
    { text: "Action", backgroundColor: "#EC7310" },
    { text: "Adventure", backgroundColor: "#9CA3AF" },
    { text: "Comedy", backgroundColor: "#9CA3AF" }, 
    { text: "Horror", backgroundColor: "#EC7310" },
    { text: "Romance", backgroundColor: "#9CA3AF" },
    { text: "Thriller", backgroundColor: "#9CA3AF" }, 
    { text: "Drama", backgroundColor: "#9CA3AF" },
    { text: "Sci-Fi", backgroundColor: "#EC7310" },
    { text: "Cyberpunk", backgroundColor: "#9CA3AF" },
    { text: "Horror", backgroundColor: "#9CA3AF" },
    { text: "Comedy", backgroundColor: "#EC7310" },
    { text: "Horror", backgroundColor: "#9CA3AF" },

  ]
  return (
    
      <ScrollView contentContainerStyle={{ paddingHorizontal: 16, paddingTop: 16, paddingBottom: 32 }} showsVerticalScrollIndicator={false}>
        <View className='flex-row flex-wrap gap-2 w-full justify-between items-center'>
          {genere.map((item, idx) => (
            <FavoriteGenere key={idx} text={item.text} backgroundColor={item.backgroundColor} />
          ))}
        </View>

          <View className='w-full mt-6'>
          <CustomButton title="Continue" backgroundColor="#EC7310" color="white" onPress={() => Navigation.navigate('Home')} />
        </View>
      </ScrollView>

  )
}

export default DetailsScreen