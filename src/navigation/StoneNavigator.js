import React from 'react';
import { useSelector } from 'react-redux';
import { createMaterialBottomTabNavigator } from '@react-navigation/material-bottom-tabs';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createStackNavigator, CardStyleInterpolators, TransitionPresets } from '@react-navigation/stack';
import { createDrawerNavigator } from '@react-navigation/drawer';
import { Platform } from 'react-native';
import { MaterialCommunityIcons, AntDesign } from '@expo/vector-icons';

import CustomDrawer from './CustomDrawer';

import { AuthScreen } from '../screens/AuthScreen';
import { IntroScreen } from '../screens/IntroScreen';
import { SignupScreen } from '../screens/SignupScreen';
import { LoginScreen } from '../screens/LoginScreen';
import { TouchIdScreen } from '../screens/TouchIdScreen';
import { ForgetPwScreen } from '../screens/ForgetPasswordScreen';
import { ResetPwScreen } from '../screens/ResetPwScreen';
import { FinishResetPwScreen } from '../screens/FinishResetPwScreen';
import { HomeScreen } from '../screens/HomeScreen';
import { ContactScreen } from '../screens/ContactScreen';
import { CartScreen } from '../screens/CartScreen';
import { DetailScreen } from '../screens/DetailScreen';
import { FavoriteScreen } from '../screens/FavoriteScreen';
import { ProductScreen } from '../screens/ProductScreen';
import { OrderScreen } from '../screens/OrderScreen';
import { PreOrderScreen } from '../screens/PreOrderScreen';
import { PaymentScreen } from '../screens/PaymentScreen';
import { AddCreditCardScreen } from '../screens/PaymentScreen';
import { FinishOrderScreen } from '../screens/FinishOrderScreen';
import { ProfileScreen } from '../screens/ProfileScreen';
import { EditProfileScreen } from '../screens/ProfileScreen';

import CustomText from '../components/UI/CustomText';

import Colors from '../utils/Colors';

const IntroStack = createStackNavigator();

export const IntroStackScreen = () => (
  <IntroStack.Navigator>
    <IntroStack.Screen
      name="IntroScreen"
      component={IntroScreen}
      options={{ headerShown: false }}
    />
  </IntroStack.Navigator>
);

const LoginStack = createStackNavigator();

export const LoginStackScreen = () => (
  <LoginStack.Navigator
    screenOptions={{
      headerShown: false,
      gestureEnabled: true,
      cardOverlayEnabled: true,
      ...TransitionPresets.ModalPresentationIOS,
    }}
    mode="modal"
  >
    <LoginStack.Screen name="LoginScreen" component={LoginScreen} />
    <LoginStack.Screen name="ForgetPwScreen" component={ForgetPwScreen} />
  </LoginStack.Navigator>
);

const AuthStack = createStackNavigator();

export const AuthStackScreen = () => (
  <AuthStack.Navigator screenOptions={{ headerShown: false }}>
    <AuthStack.Screen name="AuthScreen" component={AuthScreen} />
    <AuthStack.Screen name="LoginScreen" component={LoginStackScreen} />
    <AuthStack.Screen name="SignupScreen" component={SignupScreen} />
    <AuthStack.Screen name="FinishResetScreen" component={FinishResetPwScreen} />
  </AuthStack.Navigator>
);

const FavoriteStack = createStackNavigator();

export const FavoriteStackScreen = () => (
  <FavoriteStack.Navigator
    screenOptions={{
      headerShown: false,
      cardStyleInterpolator: CardStyleInterpolators.forVerticalIOS,
    }}
  >
    <FavoriteStack.Screen name="FavoriteScreen" component={FavoriteScreen} />
    <FavoriteStack.Screen name="Detail" component={DetailScreen} />
  </FavoriteStack.Navigator>
);

const PaymentStack = createStackNavigator();

export const PaymentStackScreen = () => (
  <PaymentStack.Navigator
    screenOptions={{
      headerShown: false,
      gestureEnabled: true,
      cardOverlayEnabled: true,
      ...TransitionPresets.ModalPresentationIOS,
    }}
  >
    <PaymentStack.Screen name="PaymentScreen" component={PaymentScreen} />
    <PaymentStack.Screen name="AddCreditCardScreen" component={AddCreditCardScreen} />
  </PaymentStack.Navigator>
);

const CartStack = createStackNavigator();

export const CartStackScreen = () => (
  <CartStack.Navigator screenOptions={{ headerShown: false }}>
    <CartStack.Screen name="CartScreen" component={CartScreen} />

    <CartStack.Screen name="PreOrderScreen" component={PreOrderScreen} />
    <CartStack.Screen name="Payment" component={PaymentStackScreen} />
    <CartStack.Screen name="AddCreditCardScreen" component={AddCreditCardScreen} />
  </CartStack.Navigator>
);

const ProductStack = createStackNavigator();

export const ProductStackScreen = () => (
  <ProductStack.Navigator
    screenOptions={{
      headerShown: false,
      cardStyleInterpolator: CardStyleInterpolators.forVerticalIOS,
    }}
  >
    <ProductStack.Screen name="ProductScreen" component={ProductScreen} />
    <ProductStack.Screen name="DetailScreen" component={DetailScreen} />
    <ProductStack.Screen name="CartScreen" component={CartStackScreen} />
  </ProductStack.Navigator>
);

const ProfileStack = createStackNavigator();

export const ProfileStackScreen = () => (
  <ProfileStack.Navigator
    screenOptions={{
      headerShown: false,
      gestureEnabled: true,
      cardOverlayEnabled: true,
      ...TransitionPresets.ModalPresentationIOS,
    }}
    mode="modal"
  >
    <ProfileStack.Screen name="Profile" component={ProfileScreen} />
    <ProfileStack.Screen name="ProfileEdit" component={EditProfileScreen} />
  </ProfileStack.Navigator>
);

const HomeStack = createStackNavigator();

export const HomeStackScreen = () => (
  <HomeStack.Navigator
    screenOptions={{
      headerShown: false,
      cardStyleInterpolator: CardStyleInterpolators.forVerticalIOS,
    }}
  >
    <HomeStack.Screen
      name="Home"
      component={HomeScreen}
    />
    <HomeStack.Screen name="Detail" component={DetailScreen} />
    <HomeStack.Screen name="Cart" component={CartStackScreen} />
    <HomeStack.Screen name="Product" component={ProductStackScreen} />
    <HomeStack.Screen name="FinishOrder" component={FinishOrderScreen} />
    <HomeStack.Screen name="ResetPw" component={ResetPwScreen} />
  </HomeStack.Navigator>
);

const Tab = createMaterialBottomTabNavigator();

// const Tab = createBottomTabNavigator();

export const TabScreen = () => {
  const carts = useSelector((state) => state.cart.cartItems);

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ focused }) => {
          let iconName;
          const color = focused ? Colors.lighter_green : Colors.grey;

          if (route.name === 'HomeTab') {
            iconName = 'home';
          } else if (route.name === 'Favorite') {
            iconName = 'hearto';
          } else if (route.name === 'Cart') {
            iconName = 'shoppingcart';
          }

          return <AntDesign name={iconName} size={23} color={color} />;
        },
      })}
      barStyle={{
        backgroundColor: Colors.light_grey,
        height: 75,
        justifyContent: 'center',
      }}
      activeColor={Colors.lighter_green}
      inactiveColor={Colors.grey}
    >
      <Tab.Screen
        name="HomeTab"
        component={HomeStackScreen}
        options={{
          tabBarLabel: 'Homepage',
        }}
      />
      <Tab.Screen
        name="Favorite"
        component={FavoriteStackScreen}
        options={() => ({
          tabBarLabel: 'Favorites',
        })}
      />
      <Tab.Screen
        name="Cart"
        component={CartStackScreen}
        options={() => ({
          tabBarLabel: 'Shopping Cart',
          tabBarBadge: carts.items.length === 0 ? null : carts.items.length,
        })}
      />
    </Tab.Navigator>
  );
};

const Drawer = createDrawerNavigator();

export const DrawerNavigator = () => {
  const user = useSelector((state) => state.auth.user);
  const drawers = [
    {
      name: 'HomeTab',
      screen: TabScreen,
      label: 'Home',
      icon: 'home-outline',
    },
    {
      name: 'Order',
      screen: OrderScreen,
      label: 'Orders',
      icon: 'receipt',
    },
    {
      name: 'Contact',
      screen: ContactScreen,
      label: 'Contact',
      icon: 'contacts',
    },
  ];

  return (
    <Drawer.Navigator
      drawerContent={(props) => <CustomDrawer {...props} />}
      drawerContentOptions={{
        activeTintColor: Colors.grey,
        itemStyle: { marginVertical: 3 },
      }}
    >
      {drawers.map(({ name, icon, label, screen }) => (
        <Drawer.Screen
          key={name}
          name={name}
          component={screen}
          options={() => ({
            title: ({ focused }) => (
              <CustomText
                style={{
                  fontSize: 14,
                  fontWeight: '500',
                  color: focused ? Colors.lighter_green : Colors.grey,
                  fontFamily: 'Roboto-Medium',
                }}
              >
                {label}
              </CustomText>
            ),
            drawerIcon: ({ focused }) => (
              <MaterialCommunityIcons
                name={icon}
                size={23}
                color={focused ? Colors.lighter_green : Colors.grey}
              />
            ),
          })}
        />
      ))}

      {Object.keys(user).length === 0 ? (
        <Drawer.Screen
          name="SignUp"
          component={AuthStackScreen}
          options={() => ({
            title: ({ focused }) => (
              <CustomText
                style={{
                  fontSize: 14,
                  fontWeight: '500',
                  color: focused ? Colors.lighter_green : Colors.grey,
                  fontFamily: 'Roboto-Medium',
                }}
              >
                Log In
              </CustomText>
            ),
            drawerIcon: ({ focused }) => (
              <MaterialCommunityIcons
                name="login"
                size={23}
                color={focused ? Colors.lighter_green : Colors.grey}
              />
            ),
          })}
        />
      ) : (
        <>
          <Drawer.Screen
            name="TouchId"
            component={TouchIdScreen}
            options={() => ({
              title: ({ focused }) => (
                <CustomText
                  style={{
                    fontSize: 14,
                    fontWeight: '500',
                    color: focused ? Colors.lighter_green : Colors.grey,
                    fontFamily: 'Roboto-Medium',
                  }}
                >
                  Touch / Face ID
                </CustomText>
              ),
              drawerIcon: ({ focused }) => (
                <MaterialCommunityIcons
                  name="security"
                  size={25}
                  color={focused ? Colors.lighter_green : Colors.grey}
                />
              ),
            })}
          />
          <Drawer.Screen
            name="Profile"
            component={ProfileStackScreen}
            options={() => ({
              title: ({ focused }) => (
                <CustomText
                  style={{
                    fontSize: 14,
                    fontWeight: '500',
                    color: focused ? Colors.lighter_green : Colors.grey,
                    fontFamily: 'Roboto-Medium',
                  }}
                >
                  Personal Information
                </CustomText>
              ),
              drawerIcon: ({ focused }) => (
                <MaterialCommunityIcons
                  name="account-circle-outline"
                  size={25}
                  color={focused ? Colors.lighter_green : Colors.grey}
                />
              ),
            })}
          />
        </>
      )}
    </Drawer.Navigator>
  );
};
