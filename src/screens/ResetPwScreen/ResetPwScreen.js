import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Field, reduxForm } from "redux-form";
import { View, StyleSheet, SafeAreaView, TouchableOpacity, Keyboard, Alert } from "react-native";
import * as SecureStore from "expo-secure-store";
import { Feather } from "@expo/vector-icons";

import { ResetPassword } from "../../reducers";

import CustomText from "../../components/UI/CustomText";
import renderField from "./components/ResetRenderFileld";
import Loader from "../../components/Loaders/Loader";

import Colors from "../../utils/Colors";

const validate = (values) => {
  const errors = {};

  if (!values.password) {
    errors.password = "Password must not be left blank";
  } else if (values.password.length < 6) {
    errors.password = "Password must be at least 6 characters long";
  }

  if (values.confirmpassword !== values.password) {
    errors.confirmpassword = "Passwords do not match";
  }

  return errors;
};

const resetForm = (props) => {
  const [showPass, setShowPass] = useState(false);
  const [showConfirmPass, setshowConfirmPass] = useState(false);

  const loading = useSelector((state) => state.auth.isLoading);

  const dispatch = useDispatch();

  const { handleSubmit, reset } = props;

  const url = props.route.params;

  const submit = async (values) => {
    try {
      console.log('values.password', values.password)
      console.log("url", url)
      await dispatch(ResetPassword(values.password, url));

      // await SecureStore.deleteItemAsync(secretKey);

      // Keyboard.dismiss;

      // await reset();

      console.log('haha')

      Alert.alert("Reset Successfully", "You can login now", [
        {
          text: "Okay",
          onPress: () => {
            props.navigation.navigate("Home");
          },
        },
      ]);
    } catch (err) {
      console.log(err)
      alert(err);
    }
  };
  return (
    <SafeAreaView style={styles.container}>
      {loading ? <Loader /> : <></>}
      <TouchableOpacity
        onPress={() => {
          props.navigation.goBack();
        }}
        style={{ position: "absolute", top: 50, left: 20 }}
      >
        <Feather
          name="arrow-left-circle"
          size={30}
          color={Colors.lighter_green}
        />
      </TouchableOpacity>
      <View style={styles.content}>
        <CustomText style={styles.title}> Reset Password </CustomText>
        <Field
          name="password"
          keyboardType="default"
          label="Password"
          component={renderField}
          secureTextEntry={!showPass ? true : false}
          placeholder="Your password"
          icon="lock-outline"
          passIcon="pass"
          showPass={showPass}
          setShowPass={setShowPass}
        />
        <Field
          name="confirmpassword"
          keyboardType="default"
          label="Confirm Password"
          component={renderField}
          secureTextEntry={!showConfirmPass ? true : false}
          placeholder="Confirm password"
          passIcon="confirm"
          icon="lock-outline"
          showConfirmPass={showConfirmPass}
          setshowConfirmPass={setshowConfirmPass}
        />
        <TouchableOpacity
          onPress={handleSubmit(submit)}
          style={{ marginVertical: 10, alignItems: "center" }}
        >
          <View style={styles.signIn}>
            <CustomText style={styles.textSign}>Reset Your Password</CustomText>
          </View>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },
  content: {
    marginTop: "20%",
    height: 300,
    paddingHorizontal: 20,
  },
  title: {
    color: Colors.lighter_green,
    fontSize: 30,
    marginBottom: 10,
  },
  signIn: {
    width: "100%",
    height: 45,
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 5,
    flexDirection: "row",
    marginBottom: 10,
    backgroundColor: Colors.lighter_green,
  },
  textSign: {
    fontSize: 15,
    color: "#fff",
  },
});

export const ResetPwScreen = reduxForm({
  form: "resetPw",
  validate,
})(resetForm);
