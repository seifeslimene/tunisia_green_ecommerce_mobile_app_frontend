import React from "react";
import { View, StyleSheet, TouchableOpacity, Linking } from "react-native";
import LottieView from "lottie-react-native";

import CustomText from "../../../components/UI/CustomText";

export const TextIcon = ({ icon, text, url }) => {
  return (
    <View style={styles.detailContainer}>
      <LottieView
        source={icon}
        autoPlay
        loop
        resizeMode='contain'
        style={{ height: 50, marginRight: 20 }}
      />
      <TouchableOpacity
        onPress={() => {
          Linking.openURL(url);
        }}
      >
        <CustomText style={styles.text}>{text}</CustomText>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  detailContainer: {
    alignItems: "center",
    marginBottom: 40,

  },
  text: {
    fontSize: 16,
    fontWeight: "500",
  },
});
