import { Linking } from 'react-native';
import values from '@src/values';

const downloadFile = (url: string, name: string) =>
  Linking.openURL(
    values.demoUploadPath.test(url)
      ? `${url}?download=${encodeURIComponent(name)}`
      : url,
  );

export default downloadFile;
