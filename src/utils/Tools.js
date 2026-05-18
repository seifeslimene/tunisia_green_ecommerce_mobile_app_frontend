import React, { useCallback } from 'react';
import { TouchableOpacity, Alert, Platform } from 'react-native';
import { Camera } from 'expo-camera';
import * as ImagePicker from 'expo-image-picker';
import * as Linking from 'expo-linking';

import * as RootNavigation from '../navigation/RootNavigation';

import Colors from './Colors';
import { customFetch, summarizeFetchResponse } from './CustomFetch';
import { STRIPE_PUBLISHABLE_KEY, API_URL } from './Config';

export const OpenURL = ({ url, children }) => {
  const handlePress = useCallback(async () => {
    const supported = await Linking.canOpenURL(url);

    if (supported) {
      await Linking.openURL(url);
    } else {
      Alert.alert(`Don't know how to open this URL: ${url}`);
    }
  }, [url]);

  return <TouchableOpacity onPress={handlePress}>{children}</TouchableOpacity>;
};

export const urlRedirect = (url) => {
  if (!url) return;

  let { path, queryParams } = Linking.parse(url);

  if (path) {
    RootNavigation.navigate(path, queryParams);
  }

  return;
};

// handle fetching timeout
export const timeoutPromise = (promise, withLogging = false) => {
  return new Promise((resolve, reject) => {
    const timeoutId = setTimeout(() => {
      reject(new Error('Timeout, Server is not responding'));
    }, 50000); // 50 seconds

    promise.then(
      (res) => {
        clearTimeout(timeoutId);
        if (withLogging) {
          console.log('res', summarizeFetchResponse(res));
        }
        resolve(res);
        if (withLogging) {
          console.log(
            '\nres         ----------------------------------------------------------------------\n'
          );
        }
      },
      (err) => {
        clearTimeout(timeoutId);
        if (withLogging) {
          console.log('err', err);
        }
        reject(err);
        if (withLogging) {
          console.log(
            '\nres         ----------------------------------------------------------------------\n'
          );
        }
      }
    );
  });
};

export const _pickImage = async (action) => {
  try {
    if (Platform.OS === 'ios') {
      const { status } = await Camera.requestCameraPermissionsAsync();

      if (status !== 'granted') {
        return alert(
          'Sorry, we need camera roll permissions to make this work!'
        );
      }
    }
    const type =
      action === 'library'
        ? ImagePicker.launchImageLibraryAsync({
            mediaTypes: ImagePicker.MediaTypeOptions.All,
            allowsEditing: true,
            aspect: [4, 4],
            quality: 1,
          })
        : ImagePicker.launchCameraAsync({
            mediaTypes: ImagePicker.MediaTypeOptions.All,
            allowsEditing: true,
            aspect: [4, 4],
            quality: 1,
          });

    let result = await type;
    return result;
  } catch (error) {}
};

export const colorCheck = (colorCode) => {
  switch (colorCode) {
    case 'yellow':
      return Colors.yellow;
    case 'green':
      return Colors.green;
    case 'purple':
      return Colors.purple;
    case 'blue':
      return Colors.water;
    case 'pink':
      return Colors.straw;
    default:
      return Colors.lighter_green;
  }
};

export const getCreditCardToken = (creditCardData) => {
  const card = {
    'card[number]': creditCardData.values.number.replace(/ /g, ''),
    'card[exp_month]': creditCardData.values.expiry.split('/')[0],
    'card[exp_year]': creditCardData.values.expiry.split('/')[1],
    'card[cvc]': creditCardData.values.cvc,
  };

  return customFetch('https://api.stripe.com/v1/tokens', {
    headers: {
      Accept: 'application/json',
      'Content-Type': 'application/x-www-form-urlencoded',
      Authorization: `Bearer ${STRIPE_PUBLISHABLE_KEY}`,
    },
    method: 'post',
    body: Object.keys(card)
      .map((key) => key + '=' + card[key])
      .join('&'),
  })
    .then((response) => response.json())
    .catch((error) => {});
};
