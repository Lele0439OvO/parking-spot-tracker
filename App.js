import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import HomeScreen from './screens/HomeScreen';
import AddScreen from './screens/AddScreen';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen name="Home" component={HomeScreen} options={{ title: 'Parking Spot Tracker' }} />
        <Stack.Screen name="Add" component={AddScreen} options={{ title: 'Record Parking Spot' }} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}