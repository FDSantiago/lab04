import { StyleSheet, Text, View } from 'react-native';

export default function DetailScreen({ route }) {
  const { item } = route.params;

  return (
    <View style={styles.screen}>
      <Text style={styles.name}>{item.name}</Text>
      <Text style={styles.label}>Status</Text>
      <Text style={styles.value}>{item.status}</Text>
      <Text style={styles.label}>Care notes</Text>
      <Text style={styles.value}>{item.notes}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#f3f8f4',
    padding: 16,
  },
  name: {
    fontSize: 24,
    fontWeight: '700',
    color: '#1f3d2b',
  },
  label: {
    marginTop: 16,
    fontSize: 14,
    color: '#5b6f61',
  },
  value: {
    marginTop: 4,
    fontSize: 18,
    color: '#1f3d2b',
  },
});
