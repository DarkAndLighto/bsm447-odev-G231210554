
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Text } from 'react-native';

import List from './Screens/List';
import Details from './Screens/Details';
import Saved from './Screens/Saved';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

function MainTabs() {
  return (
    <Tab.Navigator
      screenOptions={{
        tabBarActiveTintColor: '#1e7d65',
        tabBarInactiveTintColor: '#64748b',
        headerStyle: { backgroundColor: '#fff' },
        tabBarStyle: { backgroundColor: '#fff' },
      }}
    >
      <Tab.Screen
        name="Tarifler"
        component={List}
        options={{
          tabBarIcon: () => (
            <Text style={{ fontSize: 21 }}>🍲</Text>
          ),
        }}
      />

      <Tab.Screen
        name="Kaydedilenler"
        component={Saved}
        options={{
          tabBarIcon: () => (
            <Text style={{ fontSize: 21 }}>📅</Text>
          ),
        }}
      />
    </Tab.Navigator>
  );
}

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        screenOptions={{
          headerStyle: { backgroundColor: '#fff' },
        }}
      >
        <Stack.Screen
          name="Main"
          component={MainTabs}
          options={{ headerShown: false }}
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