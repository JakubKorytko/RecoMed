import { Linking } from 'react-native';

// Only the demo upload route accepts a file name; other addresses may be signed.
const UPLOAD_PATH = /\/media\/[0-9a-f]{32}\//;

const downloadFile = (url: string, name: string) =>
  Linking.openURL(
    UPLOAD_PATH.test(url) ? `${url}?download=${encodeURIComponent(name)}` : url,
  );

export default downloadFile;
