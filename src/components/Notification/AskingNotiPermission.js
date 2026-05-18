import * as Notifications from 'expo-notifications';

const AskingNotificationPermissonToken = async () => {
  let token;

  const { status: existingStatus } = await Notifications.getPermissionsAsync();

  let finalStatus = existingStatus;

  if (existingStatus !== 'granted') {
    const { status } = await Notifications.requestPermissionsAsync();
    finalStatus = status;
  }

  if (finalStatus !== 'granted') {
    return (token = '');
  }

  token = (await Notifications.getExpoPushTokenAsync()).data;

  return token;
};

export default AskingNotificationPermissonToken;
