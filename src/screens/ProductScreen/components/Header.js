import React from "react";
import {
  View,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  Dimensions,
  Platform,
  Animated,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { BlurView } from "expo-blur";
import PropTypes from "prop-types";

import ShareItem from "../../../components/UI/ShareItem";
import CustomText from "../../../components/UI/CustomText";

import Colors from "../../../utils/Colors";

const { width } = Dimensions.get("window");
const HEADER_HEIGHT = 180;
const HEADER_MIN = 90;
const HEADER_DISTANCE = HEADER_HEIGHT - HEADER_MIN;

export const Header = ({ navigation, searchFilterFunction, scrollY }) => {
  const headerHeight = scrollY.interpolate({
    inputRange: [0, HEADER_DISTANCE],
    outputRange: [0, -HEADER_MIN / 2],
    extrapolate: 'clamp',
  });

  const titleOpacity = scrollY.interpolate({
    inputRange: [0, HEADER_DISTANCE],
    outputRange: [1, 0],
    extrapolate: 'clamp',
  });

  const inputTranslate = scrollY.interpolate({
    inputRange: [0, HEADER_DISTANCE],
    outputRange: [0, -HEADER_MIN + 10],
    extrapolate: 'clamp',
  });

  const inputWidth = scrollY.interpolate({
    inputRange: [0, HEADER_DISTANCE],
    outputRange: [width - 20, width - 80],
    extrapolate: 'clamp',
  });
  
  return (
    <>
      <View style={styles.topBar}>
        <View style={{ position: "absolute", left: 0, top: 40, zIndex: 10 }}>
          <TouchableOpacity
            onPress={() => {
              navigation.goBack();
            }}
            style={styles.icon}
          >
            <Ionicons name="ios-arrow-back" size={25} color={Colors.white} />
          </TouchableOpacity>
        </View>
        <View style={styles.shareItem}>
          <ShareItem
            imageURL="https://www.facebook.com/seifeslimene/"
            title="Share our facebook page"
            message="Our Facebook Link"
            color="black"
          />
        </View>
        <Animated.View
          style={{
            position: "absolute",
            width: inputWidth,
            height: 40,
            transform: [{ translateY: inputTranslate }],
            bottom: -HEADER_MIN + 20,
          }}
        >
          <BlurView
            tint="dark"
            intensity={40}
            style={[{ width: "100%", borderRadius: 5 }]}
          >
            <TextInput
              placeholder="Search for products"
              placeholderTextColor={Colors.white}
              clearButtonMode="always"
              onChangeText={(text) => searchFilterFunction(text)}
              style={{
                height: 40,
                marginHorizontal: 20,
                color: Colors.white,
              }}
            />
          </BlurView>
        </Animated.View>
      </View>
      <Animated.View
        style={[
          styles.header,
          {
            transform: [{ translateY: headerHeight }],
          },
        ]}
      >
        {/* <SearchInput inputValue={searchFilterFunction} /> */}
        <Animated.View
          style={{
            opacity: titleOpacity,
            height: 50,
          }}
        >
          <CustomText style={styles.title}>All products</CustomText>
        </Animated.View>
      </Animated.View>
    </>
  );
};

Header.propTypes = {
  navigation: PropTypes.object.isRequired,
  searchFilterFunction: PropTypes.func.isRequired,
};

const styles = StyleSheet.create({
  topBar: {
    display: "flex",
    flexDirection: "row",
    justifyContent: "center",
    paddingHorizontal: 20,
    alignItems: "center",
    height: HEADER_MIN,
    zIndex: 100,
  },
  header: {
    alignItems: "center",
    justifyContent: "center",
    width: "100%",
    position: "absolute",
    height: HEADER_HEIGHT,
    backgroundColor: Colors.lighter_green,
  },
  title: {
    marginTop: Platform.OS === "android" ? 0 : 5,
    fontSize: 30,
    color: Colors.white,
  },
  shareItem: {
    position: "absolute",
    right: 0,
    top: 40,
    width: 40,
    height: 40,
    alignItems: "center",
    justifyContent: "center",
  },
  icon: {
    width: 40,
    height: 40,
    alignItems: "center",
    justifyContent: "center",
  },
});
