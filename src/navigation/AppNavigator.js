import React, { useEffect, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { LogBox } from 'react-native';
import { Host } from 'react-native-portalize';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { NavigationContainer } from '@react-navigation/native';
import * as Linking from 'expo-linking';

import { Logout } from '../reducers';

import { navigationRef } from './RootNavigation';
import { DrawerNavigator, IntroStackScreen } from './StoneNavigator';

import { urlRedirect } from '../utils/Tools';

LogBox.ignoreLogs(['Setting a timer']);
LogBox.ignoreLogs(['Remote debugger']);

export const AppNavigator = () => {
  const [value, setValue] = useState(null);

  const dispatch = useDispatch();

  const isFirstOpen = useSelector((state) => state.store.isFirstOpen);

  useEffect(() => {
    const subscription = Linking.addEventListener('url', ({ url }) => {
      urlRedirect(url);
    });
    Linking.getInitialURL().then((url) => {
      if (url) urlRedirect(url);
    });
    return () => subscription.remove();
  }, []);

  useEffect(() => {
    const isFirstTime = async () => {
      const firstOpen = await AsyncStorage.getItem('isFirstTime');
      setValue(firstOpen);
    };

    isFirstTime();

    const autoLogout = async () => {
      const getUser = await AsyncStorage.getItem('user');

      if (getUser) {
        const user = await JSON.parse(getUser);
        if (user.data.expireTime - Date.now() < 0) {
          dispatch(Logout());
        }
      }

      return;
    };
    autoLogout();
  }, []);

  useEffect(() => {
    const autoLogout = async () => {
      const getUser = await AsyncStorage.getItem('user');

      if (getUser) {
        const user = await JSON.parse(getUser);
        if (user.data.expireTime - Date.now() < 0) {
          dispatch(Logout());
        }
      }

      return;
    };

    autoLogout();
  }, []);

  return (
    <NavigationContainer ref={navigationRef}>
      <Host>
        {(isFirstOpen || value !== null) && <DrawerNavigator />}
        {!isFirstOpen && value === null && <IntroStackScreen />}
      </Host>
    </NavigationContainer>
  );
};
