import { View, Text, TextInput } from 'react-native'
import React from 'react'

const CustomizeForm = (props: {
  label: string;
  placeholder: string;
  password?: boolean;
}) => (
    <View>
        <Text className="font-bold text-1xl">{props.label}</Text>
        <TextInput
            className="border-2 border-gray-300 rounded p-4 w-full"
            placeholder={props.placeholder}
            secureTextEntry={props.password}
        />
    </View>
)

export default CustomizeForm