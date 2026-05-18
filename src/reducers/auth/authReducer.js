import AsyncStorage from '@react-native-async-storage/async-storage';

import UserMessages from '../../messages/user';

import {
  AUTH_LOADING,
  LOGIN,
  LOGOUT,
  EDIT_INFO,
  UPLOAD_PROFILEPIC,
  SIGN_UP,
  AUTH_FAILURE,
  FORGET_PASSWORD,
  RESET_PASSWORD,
} from './authActions';

const initialState = {
  user: {},
  notification: {},
  isLoading: false,
  error: false,
};

export const authReducer = (state = initialState, action) => {
  const userInformation = async () => {
    const getUser = await AsyncStorage.getItem('user');

    if (!getUser) {
      return initialState;
    }

    const parsedUser = await JSON.parse(getUser);

    return (initialState.user = parsedUser.data);
  };

  userInformation();

  switch (action.type) {
    case AUTH_LOADING: {
      return {
        ...state,
        isLoading: true
      };
    }
    case LOGIN:
      return {
        user: action.user,
        notification: UserMessages['user.login.success'],
        isLoading: false,
      };
    case SIGN_UP: {
      return {
        ...state,
        isLoading: false,
      };
    }
    case AUTH_FAILURE:
      return {
        ...state,
        isLoading: false,
      };

    case LOGOUT:
      return {
        ...state,
        user: {},
        notification: UserMessages['user.logout.sucesss'],
        isLoading: false,
      };
    case FORGET_PASSWORD:
      return {
        ...state,
        isLoading: false,
      };
    case RESET_PASSWORD:
      return {
        ...state,
        isLoading: false,
      };
    case EDIT_INFO:
      state.user.phone = action.phone;
      state.user.address = action.address;

      return {
        ...state,
        user: {
          ...state.user,
        },
        isLoading: false,
      };
    case UPLOAD_PROFILEPIC:
      state.user.profilePicture = action.profilePic;
      
      return {
        ...state,
        user: {
          ...state.user,
        },
        isLoading: false,
      };
    default:
      return state;
  }
};
