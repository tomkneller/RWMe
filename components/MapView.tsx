import { Platform } from 'react-native';

let MapView: any;
let Marker: any;

if (Platform.OS === 'web') {
  const web = require('./MapView.web');
  MapView = web.default;
  Marker = web.Marker;
} else {
  const native = require('./MapView.native');
  MapView = native.default;
  Marker = native.Marker;
}

export { Marker };
export default MapView;