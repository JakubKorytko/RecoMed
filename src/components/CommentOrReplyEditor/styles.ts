import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
  editView: {
    marginTop: 12,
    padding: 12,
    borderRadius: 10,
    borderWidth: 1,
    gap: 8,
  },
  contentText: {
    fontSize: 14,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  inputField: {
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 8,
    minHeight: 72,
    textAlignVertical: 'top',
  },
  errorText: {
    fontSize: 13,
    marginTop: -2,
  },
  buttonRow: {
    flexDirection: 'row',
    gap: 6,
  },
});

export default styles;
