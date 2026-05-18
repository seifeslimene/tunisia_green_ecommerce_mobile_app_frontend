import React, { useState, useEffect } from 'react';
import { View, StyleSheet } from 'react-native';
import { Field, reduxForm } from 'redux-form';
import PropTypes from 'prop-types';

import CustomText from '../../../components/UI/CustomText';
import renderField from './RenderField';

import Colors from '../../../utils/Colors';

const validate = (values) => {
  const errors = {};

  if (!values.name) {
    errors.name = 'Full name cannot be empty';
  } else if (values.name.length < 6) {
    errors.name = 'Full name must contain 6 or more characters';
  } else {
    errors.name = '';
  }

  if (!values.phone) {
    errors.phone = 'Phone number cannot be empty';
  } else if (values.phone.length !== 10) {
    errors.phone = 'Phone number must contain 10 characters';
  } else {
    errors.phone = '';
  }

  if (!values.address) {
    errors.address = 'Address cannot be empty';
  } else if (values.address.length < 6) {
    errors.address = 'Address must contain 6 or more characters';
  } else {
    errors.address = '';
  }

  return errors;
};

const User = ({ getReceiver, checkValidation }) => {
  const [receiverName, setReceiverName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');

  useEffect(() => {
    getReceiver(receiverName, phone, address);
  }, [receiverName, phone, address]);

  return (
    <View style={styles.container}>
      <CustomText style={styles.title}>Shipping Information</CustomText>
      <View style={styles.inputContainer}>
        <View style={styles.inputBox}>
          <Field
            name='name'
            maxLength={35}
            label='Full Name'
            keyboardType='default'
            component={renderField}
            onChangeText={(value) => setReceiverName(value)}
            checkValidation={checkValidation}
          />

          <Field
            name='phone'
            maxLength={10}
            label='Phone Number'
            component={renderField}
            onChangeText={(value) => setPhone(value)}
            keyboardType='numeric'
            returnKeyType='done'
            checkValidation={checkValidation}
          />

          <Field
            name='address'
            maxLength={35}
            label='Address'
            component={renderField}
            onChangeText={(value) => setAddress(value)}
            keyboardType='default'
            checkValidation={checkValidation}
          />
        </View>
      </View>
    </View>
  );
};

User.propTypes = {
  getReceiver: PropTypes.func.isRequired,
  checkValidation: PropTypes.func.isRequired,
};

const styles = StyleSheet.create({
  container: {},
  title: {
    fontSize: 15,
    color: Colors.text,
    fontWeight: '500',
    marginVertical: 10,
    marginHorizontal: 10,
  },
  inputContainer: {
    backgroundColor: '#fff',
    paddingHorizontal: 10,
  },
});

export const UserForm = reduxForm({
  form: 'user',
  validate,
})(User);
