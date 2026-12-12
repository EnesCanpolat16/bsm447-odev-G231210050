import { useContext } from 'react';
import { NavigationContainer, DarkTheme, DefaultTheme } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';

import ListeScreen from './screens/ListeScreen';
import KaydedilenlerScreen from './screens/KaydedilenlerScreen';
import DetayScreen from './screens/DetayScreen';
import { TemaProvider, TemaContext } from './TemaContext';

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

function Sekmeler() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ color, size }) => {
          const icon = route.name === 'Liste' ? 'restaurant' : 'bookmark';
          return <Ionicons name={icon} size={size} color={color} />;
        },
        tabBarActiveTintColor: 'tomato',
      })}
    >
      <Tab.Screen name="Liste" component={ListeScreen} />
      <Tab.Screen name="Kaydedilenler" component={KaydedilenlerScreen} />
    </Tab.Navigator>
  );
}

function Uygulama() {
  const { koyu } = useContext(TemaContext);

  return (
    <NavigationContainer theme={koyu ? DarkTheme : DefaultTheme}>
      <Stack.Navigator>
        <Stack.Screen
          name="Sekmeler"
          component={Sekmeler}
          options={{ headerShown: false }}
        />
        <Stack.Screen name="Detay" component={DetayScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

export default function App() {
  return (
    <SafeAreaProvider>
      <TemaProvider>
        <Uygulama />
      </TemaProvider>
    </SafeAreaProvider>
  );
}
