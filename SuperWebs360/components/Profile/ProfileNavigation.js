import React from "react";
import Login from '../../components/Login'
import { createNativeStackNavigator } from '@react-navigation/native-stack';


const ProfileNavigation = () => {
  const Stack = createNativeStackNavigator();
  return (
    <Stack.Navigator
     
      screenOptions={{ headerShown: false }}
    >
      <Stack.Screen name="Login" component={Login} />
      
    </Stack.Navigator>
  );
};

export default ProfileNavigation;
