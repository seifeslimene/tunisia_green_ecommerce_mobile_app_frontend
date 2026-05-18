import React, { useEffect } from "react";
import { Platform } from "react-native";
import * as Notifications from "expo-notifications";

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: false,
    shouldSetBadge: true,
  }),
});

const LocalNotification = () => {
  const trigger =
    Platform.OS === "ios"
      ? {
          hour: 8,
          minute: 15,
          type: "daily",
        }
      : {
          hour: 8,
          minute: 15,
          repeats: true,
        };
        
  useEffect(() => {
    Notifications.cancelAllScheduledNotificationsAsync();

    const triggerNotificationHandler = async () => {
      await Notifications.scheduleNotificationAsync({
        content: {
          title: "Have a great day! ^^",
          body: "Choose luck, buy success with Tunisia Green E-commerce",
          data: { mySpecialData: "Some text" },
        },
        trigger: trigger,
      });
    };

    triggerNotificationHandler();

    const backgroundSubscription = Notifications.addNotificationResponseReceivedListener(
      (response) => {
      }
    );

    const foregroundSubscription = Notifications.addNotificationReceivedListener(
      (notification) => {
      }
    );

    return () => {
      backgroundSubscription.remove();
      foregroundSubscription.remove();
    };
  }, []);

  return <></>;
};

export default LocalNotification;
