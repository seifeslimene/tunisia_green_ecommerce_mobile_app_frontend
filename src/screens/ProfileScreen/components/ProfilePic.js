import React from 'react';
import {
  View,
  StyleSheet,
  TouchableOpacity,
  Image,
  ActionSheetIOS,
  Platform,
} from 'react-native';
import { useActionSheet } from '@expo/react-native-action-sheet';
import { FontAwesome } from '@expo/vector-icons';
import PropTypes from 'prop-types';

import CustomText from '../../../components/UI/CustomText';

import Colors from '../../../utils/Colors';
import { _pickImage } from '../../../utils/Tools';

export const ProfilePic = ({
  user,
  imageUri,
  setImageUri,
  setFilename,
  setType,
  setUploadButton,
}) => {
  const { showActionSheetWithOptions } = useActionSheet();

  const UploadProfileHandler = () => {
    const options = ['Take Photo', 'Choose From Library', 'Cancel'];

    showActionSheetWithOptions(
      {
        options,
      },
      async (buttonIndex) => {
        let result;

        if (buttonIndex === 2) {
          return;
        } else if (buttonIndex === 0) {
          const data = await _pickImage('camera');
          result = data;
        } else if (buttonIndex === 1) {
          const data = await _pickImage('library');
          result = data;
        }

        if (!result.cancelled) {
          let localUri = result.uri;
          let filename = localUri.split('/').pop();
          setImageUri(localUri);
          setFilename(filename);
          setType(result.type);
          setUploadButton(false);
        }
      }
    );
  };

  return (
    <View>
      <View style={{ height: 50, alignItems: 'center' }}>
        <Image
          style={styles.profilePic}
          source={
            (imageUri && imageUri.length === 0 || !imageUri) ? user?.profilePicture === '' ? require('../../../assets/Images/defaultprofile.png') : { uri: user?.profilePicture + '?timestamp=' + new Date().getTime() } : { uri: imageUri }
          }
        />
        <View
          style={{
            width: '100%',
            alignItems: 'flex-end',
            transform: [{ translateY: -110 }, { translateX: -5 }],
          }}
        >
          <View style={styles.cameraContainer}>
            <TouchableOpacity onPress={UploadProfileHandler}>
              <FontAwesome name='camera' size={15} color='white' />
            </TouchableOpacity>
          </View>
        </View>
      </View>
      <CustomText style={styles.userName}>{user.name}</CustomText>
    </View>
  );
};

ProfilePic.propTypes = {
  user: PropTypes.object.isRequired,
  imageUri: PropTypes.string.isRequired,
  setImageUri: PropTypes.func.isRequired,
  setFilename: PropTypes.func.isRequired,
  setType: PropTypes.func.isRequired,
  setUploadButton: PropTypes.func.isRequired,
};

const styles = StyleSheet.create({
  profilePic: {
    resizeMode: Platform.OS === 'android' ? 'cover' : 'contain',
    width: 120,
    height: 120,
    borderRadius: 60,
    transform: [{ translateY: -70 }],
    borderWidth: 3,
    borderColor: '#fff',
  },
  cameraContainer: {
    height: 30,
    width: 30,
    borderRadius: 15,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.leave_green,
  },
  userName: {
    fontSize: 20,
    marginTop: 10,
    color: Colors.leave_green,
    textAlign: 'center',
  },
});
