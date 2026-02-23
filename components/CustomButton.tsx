import { View, Text,TouchableOpacity } from 'react-native'
import React from 'react'
const CustomButton = ({
  title,
  backgroundColor,
  color,
  onPress,
}: {
  title: string;
  backgroundColor: string;
  color: string;
  onPress: () => void;
}) => {
  return (
    <TouchableOpacity
      onPress={onPress} 
      style={{
        backgroundColor,
        padding: 15,
        borderRadius: 10,
      }}
    >
      <Text style={{ color, textAlign: "center" }}>
        {title}
      </Text>
    </TouchableOpacity>
  );
};

export default CustomButton