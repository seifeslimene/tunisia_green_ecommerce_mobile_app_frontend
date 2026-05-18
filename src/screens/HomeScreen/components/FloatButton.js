import React, { useState } from 'react';
import { Linking } from 'react-native';
import { FAB } from 'react-native-paper';

import Colors from '../../../utils/Colors';

export const FloatButton = () => {
  const [state, setState] = useState({ open: false });
  const onStateChange = ({ open }) => setState({ open });

  const { open } = state;

  return (
    <FAB.Group
      open={open}
      icon={open ? 'send' : 'square-edit-outline'}
      color='#fff'
      fabStyle={{
        backgroundColor: Colors.blue,
        bottom: 10,
      }}
      actions={[
        {
          icon: 'phone',
          onPress: () => Linking.openURL('tel:0021653891387'),
        },
        {
          icon: 'chat-processing',
          onPress: () => Linking.openURL('https://zalo.me/0359688238'),
        },
        {
          icon: 'facebook-messenger',
          onPress: () =>
            Linking.openURL(
              'https://www.messenger.com/t/seifesli',
            ),
        },
      ]}
      onStateChange={onStateChange}
      onPress={() => {
        if (open) {

        }
      }}
    />
  );
};
