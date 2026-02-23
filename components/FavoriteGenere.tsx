import { View, Text } from 'react-native'
import React from 'react'
import { ScrollView } from 'react-native';

const FavoriteGenere = (props: 
    { text: string;
         backgroundColor: string 
        }) => {
  return (
    <View style={{ backgroundColor: props.backgroundColor, padding: 10, borderRadius: 5, width: '100%'  }}>
      <Text style={{ color: 'white', padding: 10, borderRadius: 5, width: '100%' }}>{props.text}</Text>
    </View>
  )
}

export default FavoriteGenere