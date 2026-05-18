import 'react-native-gesture-handler';

import './src/polyfills/patchRnDeprecatedPropTypes';

import React, { useEffect, useState } from 'react';
import { createStore, combineReducers, applyMiddleware } from 'redux';
import { Provider } from 'react-redux';
import ReduxThunk from 'redux-thunk';
import { reducer as formReducer } from 'redux-form';
import { composeWithDevTools } from 'redux-devtools-extension';
import { StatusBar } from 'expo-status-bar';
import * as SplashScreen from 'expo-splash-screen';
import { Asset } from 'expo-asset';
import * as Font from 'expo-font';

import {
  authReducer,
  cartReducer,
  favoriteReducer,
  orderReducer,
  productReducer,
} from './src/reducers';

import { AppNavigator } from './src/navigation';

const rootReducer = combineReducers({
  store: productReducer,
  cart: cartReducer,
  order: orderReducer,
  auth: authReducer,
  fav: favoriteReducer,
  form: formReducer,
});

const store = createStore(rootReducer, composeWithDevTools(applyMiddleware(ReduxThunk)));

SplashScreen.preventAutoHideAsync().catch(() => {});

const LoadAssets = async () => {
  const imageAssets = Asset.loadAsync([
    require('./src/assets/Images/banner1.jpg'),
    require('./src/assets/Images/banner3.jpg'),
    require('./src/assets/Images/banner4.jpg'),
    require('./src/assets/Images/banner5.jpg'),
    require('./src/assets/Images/banner6.jpg'),
    require('./src/assets/Images/bg1.jpg'),
    require('./src/assets/Images/bg2.jpg'),
    require('./src/assets/Images/bg3.jpg'),
    require('./src/assets/Images/creditcards.png'),
    require('./src/assets/Images/defaultprofile.jpg'),
    require('./src/assets/Images/defaultprofile.png'),
    require('./src/assets/Images/faceid.png'),
    require('./src/assets/Images/flower3.jpg'),
    require('./src/assets/Images/logo1.png'),
    require('./src/assets/Images/logoNoText.png'),
    require('./src/assets/Images/logoTextWhite.png'),
    require('./src/assets/Images/slide1.png'),
    require('./src/assets/Images/slide2.png'),
    require('./src/assets/Images/slide3.png'),
    require('./src/assets/Images/social1.png'),
    require('./src/assets/Images/social2.png'),
    require('./src/assets/Images/social3.png'),
    require('./src/assets/Images/Zalo.png'),
  ]);

  const fetchFonts = Font.loadAsync({
    'Roboto-Bold': require('./src/assets/Fonts/Roboto-Bold.ttf'),
    'Roboto-BoldItalic': require('./src/assets/Fonts/Roboto-BoldItalic.ttf'),
    'Roboto-Italic': require('./src/assets/Fonts/Roboto-Italic.ttf'),
    'Roboto-LightItalic': require('./src/assets/Fonts/Roboto-LightItalic.ttf'),
    'Roboto-Medium': require('./src/assets/Fonts/Roboto-Medium.ttf'),
    'Roboto-MediumItalic': require('./src/assets/Fonts/Roboto-MediumItalic.ttf'),
    'Roboto-Regular': require('./src/assets/Fonts/Roboto-Regular.ttf'),
  });

  return Promise.all([imageAssets, fetchFonts]);
};

export default function App() {
  const [appReady, setAppReady] = useState(false);

  useEffect(() => {
    let mounted = true;
    LoadAssets()
      .catch((e) => console.warn(e))
      .finally(async () => {
        if (!mounted) return;
        await SplashScreen.hideAsync().catch(() => {});
        setAppReady(true);
      });
    return () => {
      mounted = false;
    };
  }, []);

  if (!appReady) {
    return null;
  }

  return (
    <Provider store={store}>
      <StatusBar />
      <AppNavigator />
    </Provider>
  );
}
