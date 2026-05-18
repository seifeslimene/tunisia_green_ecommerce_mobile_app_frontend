/**
 * RN 0.68+ emits warnings when libs read ViewPropTypes from `react-native`.
 * Patch the public exports before App pulls in navigation/paper.
 */

import * as RN from 'react-native';
import { LogBox } from 'react-native';

try {
  const Deprecated = require('deprecated-react-native-prop-types');
  const entries = [
    ['ViewPropTypes', Deprecated.ViewPropTypes],
    ['ColorPropType', Deprecated.ColorPropType],
    ['EdgeInsetsPropType', Deprecated.EdgeInsetsPropType],
    ['PointPropType', Deprecated.PointPropType],
    ['ImagePropTypes', Deprecated.ImagePropTypes],
    ['TextInputPropTypes', Deprecated.TextInputPropTypes],
    ['TextPropTypes', Deprecated.TextPropTypes],
  ];

  for (const [key, value] of entries) {
    if (value == null) continue;
    Object.defineProperty(RN, key, {
      configurable: true,
      enumerable: true,
      writable: true,
      value,
    });
  }
} catch {
  // Fallback if the RN module namespace cannot be patched on a given runtime.
}

LogBox.ignoreLogs([/ViewPropTypes will be removed from React Native/]);
