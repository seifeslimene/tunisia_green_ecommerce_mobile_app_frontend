import React from "react";
import { NumericFormat } from "react-number-format";
import { View, StyleSheet } from "react-native";

import CustomText from "./CustomText";

import Colors from "../../utils/Colors";

const Number = ({ price, color }, props) => {
  return (
    <NumericFormat
      value={price}
      displayType={"text"}
      thousandSeparator={true}
      suffix={" TND"}
      renderText={(formattedValue) => (
        <View
          style={
            color
              ? { ...styles.priceContainer, backgroundColor: color }
              : styles.container
          }
        >
          <CustomText
            style={{ ...props.style, color: color ? "#fff" : Colors.red }}
          >
            {formattedValue}
          </CustomText>
        </View>
      )}
    />
  );
};

const styles = StyleSheet.create({
  container: {},
  priceContainer: {
    paddingHorizontal: 7,
    paddingVertical: 5,
    borderRadius: 5,
    shadowColor: "black",
    shadowOpacity: 0.3,
    shadowOffset: { width: 0, height: 2 },
    elevation: 1,
  },
  price: {
    fontSize: 13,
  },
});

export default Number;
