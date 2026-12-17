import { StyleSheet, Text, View } from 'react-native';

export default function ItemCard({ name, status, needsAttention = false }) {
  return (
    // challenge task: the border changes based on the needsAttention prop
    <View style={[styles.card, needsAttention && styles.cardAttention]}>
      <Text style={styles.name}>{name}</Text>
      <Text style={[styles.status, needsAttention && styles.statusAttention]}>{status}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    borderWidth: 2,
    borderColor: '#cfe3d2',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
  },
  cardAttention: {
    borderColor: '#d9822b',
  },
  name: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1f3d2b',
  },
  status: {
    marginTop: 4,
    fontSize: 14,
    color: '#5b6f61',
  },
  statusAttention: {
    color: '#a3540f',
    fontWeight: '600',
  },
});
