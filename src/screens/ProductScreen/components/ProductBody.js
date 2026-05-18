import React, { useRef } from 'react';
import {
  View,
  StyleSheet,
  TouchableWithoutFeedback,
  Keyboard,
  SectionList,
  Animated,
} from 'react-native';
import PropTypes from 'prop-types';

import CustomText from '../../../components/UI/CustomText';
import Colors from '../../../utils/Colors';
import HorizontalItem from './HorizontalItem';
import { Header } from './Header';

ITEM_HEIGHT = 100;

const AnimatedSectionList = Animated.createAnimatedComponent(SectionList);

export const ProductBody = ({
  navigation,
  productsFilter,
  searchFilterFunction,
}) => {
  const DATA = [];
  const materials =
    productsFilter &&
    productsFilter.filter((product) => product.type === 'material');
  const credits =
    productsFilter &&
    productsFilter.filter((product) => product.type === 'credit');
  const games =
    productsFilter &&
    productsFilter.filter((product) => product.type === 'game');
  DATA.push({ title: 'Materials Here', data: materials });
  DATA.push({ title: 'Credits Here', data: credits });
  DATA.push({ title: 'Games Here', data: games });
  const scrollY = useRef(new Animated.Value(0)).current;
  const sectionListRef = useRef(null);

  return (
    <View style={styles.container}>
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <Header
          navigation={navigation}
          searchFilterFunction={searchFilterFunction}
          scrollY={scrollY}
        />
      </TouchableWithoutFeedback>
      {!productsFilter || (productsFilter && productsFilter.length === 0) ? (
        <CustomText style={{ textAlign: 'center', marginTop: 110 }}>
          No products found
        </CustomText>
      ) : (
        <AnimatedSectionList
          sections={DATA}
          keyExtractor={(item) => item._id}
          ref={sectionListRef}
          renderSectionHeader={({ section: { title } }) => (
            <View style={styles.header}>
              <CustomText style={styles.title}>{title}</CustomText>
            </View>
          )}
          renderItem={({ item }) => (
            <HorizontalItem item={item} navigation={navigation} />
          )}
          stickySectionHeadersEnabled={false}
          scrollEventThrottle={1}
          onScroll={Animated.event(
            [{ nativeEvent: { contentOffset: { y: scrollY } } }],
            { useNativeDriver: true }
          )}
          contentContainerStyle={{ marginTop: 90, paddingBottom: 100 }}
        />
      )}
    </View>
  );
};

ProductBody.propTypes = {
  navigation: PropTypes.object,
  productsFilter: PropTypes.array,
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  tabBar: {
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  header: {
    height: 40,
    paddingHorizontal: 20,
    justifyContent: 'center',
    backgroundColor: Colors.white,
  },
  title: {
    fontSize: 16,
    fontWeight: '500',
    color: Colors.lighter_green,
  },
});
