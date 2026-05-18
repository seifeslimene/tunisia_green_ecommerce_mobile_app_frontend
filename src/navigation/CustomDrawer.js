import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  DrawerContentScrollView,
  DrawerItem,
  DrawerItemList,
} from '@react-navigation/drawer';
import {
  View,
  StyleSheet,
  Image,
  StatusBar,
  Alert,
  Text,
  Platform,
} from 'react-native';
import { Drawer } from 'react-native-paper';
import { TouchableOpacity } from 'react-native-gesture-handler';
import { MaterialCommunityIcons } from '@expo/vector-icons';

import { Logout as LogoutAction } from '../reducers';

import CustomText from '../components/UI/CustomText';

import Colors from '../utils/Colors';
import { OpenURL } from '../utils/Tools';

const FB_URL = 'https://www.facebook.com/seifeslimene/';
const YOUTUBE_URL = 'https://www.youtube.com/';

export default (props) => {
  const user = useSelector((state) => state.auth.user);

  const dispatch = useDispatch();

  const Logout = () => {
    Alert.alert('Logout', 'Are you sure you want to log out?', [
      {
        text: 'Cancel',
        style: 'cancel',
      },
      {
        text: 'Confirm',
        onPress: () => {
          dispatch(LogoutAction());
          props.navigation.navigate('Home');
        },
      },
    ]);
  };

  const { state, ...rest } = props;
  const newState = { ...state };

  return (
    <View style={styles.container}>
      <DrawerContentScrollView {...props}>
        {Object.keys(user).length === 0 ? (
          <View style={{ alignItems: 'center', marginVertical: 20 }}>
            <Image
              style={styles.logo}
              source={require('../assets/Images/logo1.png')}
            />
          </View>
        ) : (
          <>
            <View style={styles.profileContainer}>
              <TouchableOpacity
                onPress={() => props.navigation.navigate('Profile')}
              >
                <Image
                  style={styles.profilePic}
                  source={
                    user?.profilePicture === ''
                      ? require('../assets/Images/defaultprofile.png')
                      : {
                          uri:
                            user.profilePicture +
                            '?timestamp=' +
                            new Date().getTime(),
                        }
                  }
                />
              </TouchableOpacity>
              <View style={{ justifyContent: 'center' }}>
                <Text
                  style={{
                    color: Colors.green,
                    fontSize: 18,
                    paddingHorizontal: 10,
                    paddingVertical: 0,
                  }}
                >
                  {user.name}
                </Text>
                <Text
                  style={{
                    color: Colors.grey,
                    fontSize: 15,
                    paddingHorizontal: 10,
                  }}
                >
                  See your profile
                </Text>
              </View>
            </View>
          </>
        )}
        <View>
          <DrawerItemList state={newState} {...rest} />
          <Drawer.Section style={styles.drawerSection}></Drawer.Section>
          <View style={styles.social}>
            <OpenURL url={FB_URL}>
              <Image
                style={{ resizeMode: 'contain', width: 80, height: 80 }}
                source={require('../assets/Images/social1.png')}
              />
            </OpenURL>
            <OpenURL url={YOUTUBE_URL}>
              <Image
                style={{ resizeMode: 'contain', width: 80, height: 80 }}
                source={require('../assets/Images/social3.png')}
              />
            </OpenURL>
            <OpenURL url={FB_URL}>
              <Image
                style={{ resizeMode: 'contain', width: 80, height: 80 }}
                source={require('../assets/Images/social2.png')}
              />
            </OpenURL>
          </View>
        </View>
      </DrawerContentScrollView>
      {Object.keys(user).length === 0 ? (
        <></>
      ) : (
        <DrawerItem
          onPress={Logout}
          label={() => (
            <View style={styles.logout}>
              <MaterialCommunityIcons
                name='logout'
                size={25}
                style={{ marginRight: 30 }}
                color={Colors.dark}
              />
              <CustomText
                style={{
                  fontSize: 14,
                  color: Colors.dark,
                  fontWeight: '500',
                  fontFamily: 'Roboto-Medium',
                }}
              >
                Sign out
              </CustomText>
            </View>
          )}
        />
      )}

      <View style={styles.version}>
        <DrawerItem
          label={() => (
            <CustomText
              style={{ color: Colors.grey, fontFamily: 'Roboto-LightItalic' }}
            >
              TGE-Commerce App Version 1.0
            </CustomText>
          )}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : 0,
  },
  profileContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: 20,
    marginVertical: 20,
  },
  profilePic: {
    resizeMode: Platform.OS === 'android' ? 'cover' : 'contain',
    width: 50,
    height: 50,
    borderRadius: 25,
  },
  logo: {
    resizeMode: 'contain',
    width: '80%',
    height: 100,
  },
  logoutSection: {
    backgroundColor: Colors.lighter_green,
    borderRadius: 5,
    marginHorizontal: 10,
    height: 50,
    marginVertical: 20,
  },
  actionButton: {
    flexDirection: 'row',
    marginHorizontal: 10,
    height: 40,
    marginBottom: 10,
  },
  drawerSection: {
    marginTop: 10,
  },
  social: {
    marginTop: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginHorizontal: 10,
  },
  logout: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  version: {
    height: 60,
    borderTopWidth: 1,
    borderTopColor: Colors.light_grey,
  },
});
