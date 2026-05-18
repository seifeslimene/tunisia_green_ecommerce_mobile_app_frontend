import React from "react";
import { View, StyleSheet, TouchableOpacity, FlatList } from "react-native";
import PropTypes from "prop-types";

import Messages from "../../../messages/user";

import CustomText from "../../../components/UI/CustomText";
import { FavoriteItem } from "./FavoriteItem";

import Colors from "../../../utils/Colors";

export const FavoriteBody = ({
  navigation,
  FavoriteProducts,
  user,
  loadFavoriteProducts,
  isRefreshing,
}) => {
  return (
    <>
      {Object.keys(user).length === 0 ? (
        <View style={styles.center}>
          <CustomText>{Messages["user.login.require"]}</CustomText>
          <View
            style={{
              borderWidth: 1,
              paddingHorizontal: 15,
              paddingVertical: 10,
              backgroundColor: Colors.lighter_green,
              borderRadius: 5,
              borderColor: Colors.lighter_green,
              marginTop: 10,
            }}
          >
            <TouchableOpacity onPress={() => navigation.navigate("SignUp")}>
              <CustomText style={{ color: "#fff" }}>Continue</CustomText>
            </TouchableOpacity>
          </View>
        </View>
      ) : FavoriteProducts.length === 0 ? (
        <View style={styles.center}>
          <CustomText style={{ fontSize: 16 }}>
            No products in favorites
          </CustomText>
          <CustomText style={{ fontSize: 16 }}>
            Start adding products!
          </CustomText>
        </View>
      ) : (
        <FlatList
          data={FavoriteProducts}
          onRefresh={loadFavoriteProducts}
          refreshing={isRefreshing}
          keyExtractor={(item) => item._id}
          renderItem={({ item }) => {
            return <FavoriteItem navigation={navigation} item={item} />;
          }}
        />
      )}
    </>
  );
};

FavoriteBody.propTypes = {
  user: PropTypes.object.isRequired,
  navigation: PropTypes.object.isRequired,
  FavoriteProducts: PropTypes.array.isRequired,
};

const styles = StyleSheet.create({
  center: { flex: 1, alignItems: "center", justifyContent: "center" },
});
