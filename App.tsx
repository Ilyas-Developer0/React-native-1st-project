import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { View, Text,Button,ScrollView } from 'react-native'
import './global.css'
import HomeScreen from './screens/HomeScreen'
import DetailsScreen from './screens/DetailsScreen'
import { useNavigation } from '@react-navigation/native'
import LoginScreen from './screens/LoginScreen'
import RegisterScreen from './screens/RegisterationScreen'
import { NavigationContainer } from '@react-navigation/native';
  const Stack = createNativeStackNavigator();

const App = () => {
  return (
    
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen 
          name="Home" 
          component={HomeScreen} 
        />
        <Stack.Screen 
          name="Back" 
          component={LoginScreen} 
        />
        <Stack.Screen 
          name="Register" 
          component={RegisterScreen} 
        />
          <Stack.Screen 
          name="Choose your Favorite Genre" 
          component={DetailsScreen} 
        />
      </Stack.Navigator>
    </NavigationContainer>
  )
}

export default App