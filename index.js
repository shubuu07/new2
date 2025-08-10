/**
 * @format
 */

import { AppRegistry, Text, TextInput } from 'react-native';
import App from './App';
import { name as appName } from './app.json';

// Disable font scaling globally
Text.defaultProps = {
    ...Text.defaultProps,
    allowFontScaling: false,
};

TextInput.defaultProps = {
    ...TextInput.defaultProps,
    allowFontScaling: false,
};

// Register the main component
AppRegistry.registerComponent(appName, () => App);
