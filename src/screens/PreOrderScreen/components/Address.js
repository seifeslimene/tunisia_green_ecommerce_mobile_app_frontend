import React, { useState, useCallback, useEffect } from "react";
import { View, StyleSheet, Dimensions, Platform } from "react-native";
import RNPickerSelect from "react-native-picker-select";
import { MaterialIcons } from "@expo/vector-icons";
import PropTypes from "prop-types";

import ProvincesData from "../../../utils/ProvincesData";
import Provinces from "../../../utils/Proinces";
import Colors from "../../../utils/Colors";

const { width } = Dimensions.get("window");

const Address = ({ getInfo }) => {
  const initialTown = [{ label: "Select District", value: "1" }];
  const [selectedProvince, setselectedProvince] = useState("");
  const [selectedTown, setselectedTown] = useState("");
  const [getTowns, setGetTowns] = useState(initialTown);


  const townsFilter = useCallback(
    (name) => {
      if (name === "1") {
        setselectedTown("");
      } else {
        const towns = ProvincesData.filter(
          (province) => province.name === name
        );

        const town = towns.map((town) => {
          const result = Object.keys(town.cities).map((key) => {
            return town.cities[key];
          });
          const townsFilter = result.map((town) => {
            return { label: town, value: town };
          });
          return townsFilter;
        });

        setselectedProvince(name);
        setGetTowns(town[0]);
      }
    },
    [selectedProvince]
  );

  useEffect(() => {
    getInfo(selectedProvince, selectedTown);
  }, [selectedProvince, selectedTown]);

  const showIconPlatform =
    Platform.OS === "android" ? (
      <></>
    ) : (
      <MaterialIcons
        style={styles.icon}
        name='keyboard-arrow-down'
        size={25}
        color='black'
      />
    );

  return (
    <View style={styles.container}>
      <View style={[styles.boxSelect, { marginTop: 15 }]}>
        <View>
          <RNPickerSelect
            onValueChange={(value) => townsFilter(value)}
            placeholder={{ label: "Province/City", value: "1" }}
            items={Provinces}
            style={pickerSelectStyles}
            allowFontScaling={false}
          />
        </View>
        {showIconPlatform}
      </View>
      <View style={styles.boxSelect}>
        <View>
          <RNPickerSelect
            onValueChange={(value) => setselectedTown(value)}
            placeholder={{ label: "District", value: "" }}
            items={getTowns}
            value={selectedTown}
            style={pickerSelectStyles}
            allowFontScaling={false}
          />
        </View>
        {showIconPlatform}
      </View>
    </View>
  );
};

Address.propTypes = {
  getInfo: PropTypes.func.isRequired,
};

const styles = StyleSheet.create({
  container: { flex: 1, paddingHorizontal: 10, backgroundColor: "#fff" },
  boxSelect: {
    borderWidth: 1,
    borderColor: Colors.grey,
    height: 60,
    justifyContent: "space-between",
    marginBottom: 15,
    paddingHorizontal: 10,
    borderColor: Colors.text,
    borderRadius: 5,
    flexDirection: "row",
    alignItems: "center",
    position: "relative",
  },
  icon: {
    position: "absolute",
    right: 10,
  },
});

const pickerSelectStyles = StyleSheet.create({
  inputIOS: {
    fontSize: 15,
    color: "black",
    paddingVertical: 10,
    width: width,
  },
  inputAndroid: {
    fontSize: 15,
    color: "black",
    paddingVertical: 10,
    paddingRight: width - 30,
  },
});

export default Address;
