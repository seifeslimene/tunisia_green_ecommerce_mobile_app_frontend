import React from "react";
import { View, StyleSheet } from "react-native";
import { MaterialCommunityIcons, MaterialIcons } from "@expo/vector-icons";
import PropTypes from "prop-types";

import CustomText from "../../../components/UI/CustomText";

import Colors from "../../../utils/Colors";

const Detail = ({ icon, content }) => {
  const Icon =
    icon === "location-on" || icon === "person"
      ? MaterialIcons
      : MaterialCommunityIcons;
      
  return (
    <View style={styles.infoContainer}>
      <Icon name={icon} size={28} color={Colors.grey} />
      <CustomText style={styles.detailText}>{content}</CustomText>
    </View>
  );
};

Detail.propTypes = {
  icon: PropTypes.string,
  content: PropTypes.string,
};

const styles = StyleSheet.create({
  infoContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    borderBottomWidth: 1,
    borderBottomColor: Colors.grey,
    height: 60,
    alignItems: "center",
  },
  detailText: {
    fontWeight: "500",
    color: Colors.text,
  },
});

export default Detail;
