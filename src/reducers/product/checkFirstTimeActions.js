import AsyncStorage from '@react-native-async-storage/async-storage';

export const FIRST_OPEN = 'FIRST_OPEN';

const saveDataToStorage = (name, data) => {
  AsyncStorage.setItem(
    name,
    JSON.stringify({
      data,
    }),
  );
};

export const firstOpen = () => {
  saveDataToStorage('isFirstTime', 'First Time Open the App');
  
  return {
    type: 'FIRST_OPEN',
  };
};
