import { Platform } from 'react-native';
import Constants from 'expo-constants';

const API_PATH = '/api/v1';
const API_PORT = 8081;

function devApiHost() {
  if (Platform.OS === 'web') {
    return 'localhost';
  }
  const debuggerHost = Constants.manifest?.debuggerHost;
  if (debuggerHost) {
    return debuggerHost.split(':')[0];
  }
  if (Platform.OS === 'android') {
    return '10.0.2.2';
  }
  return 'localhost';
}

export const API_URL = __DEV__
  ? `http://${devApiHost()}:${API_PORT}${API_PATH}`
  : `http://localhost:${API_PORT}${API_PATH}`;

export const secretKey = 'secretKey';
export const STRIPE_PUBLISHABLE_KEY =
  'pk_test_51HpY0KKxln5VKt2jn7NbyaJwDbU4tcxEZonjYTuP9eiVngMYnBqD8F9uN37dHPHWoXssH5CiMP5mLT2FZBk0R7dC00tLTsy70R';
