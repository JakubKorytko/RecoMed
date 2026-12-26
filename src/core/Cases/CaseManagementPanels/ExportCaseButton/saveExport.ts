import { File, Paths } from 'expo-file-system';
import { shareAsync } from 'expo-sharing';

// A phone has no downloads folder to drop into, so the file goes to the share sheet.
const saveExport = async (fileName: string, payload: string) => {
  const file = new File(Paths.cache, fileName);
  file.create({ overwrite: true });
  file.write(payload);
  await shareAsync(file.uri, { mimeType: 'application/json' });
};

export default saveExport;
