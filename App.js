
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import List from './Screens/List';
import Details from './Screens/Details';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        screenOptions={{
          headerStyle: { backgroundColor: '#fff' },
        }}
      >
        <Stack.Screen
          name="Tarifler"
          component={List}
          options={{ title: 'Tarifler' }}
        />

        <Stack.Screen
          name="Detay"
          component={Details}
          options={({ route }) => ({
            title: route.params?.recipe?.name || 'Tarif Detayı',
          })}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}