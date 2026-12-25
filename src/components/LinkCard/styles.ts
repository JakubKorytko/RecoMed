import { StyleSheet } from 'react-native';
import Typography from '@src/theme/typography';

const styles = StyleSheet.create({
  wrap: { paddingHorizontal: 16, marginTop: 12 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 10, padding: 14 },
  texts: { flex: 1 },
  title: { ...Typography.body.md, fontWeight: '700' },
  subtitle: { ...Typography.body.sm },
});

export default styles;
