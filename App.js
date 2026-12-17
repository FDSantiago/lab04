import { StatusBar } from 'expo-status-bar';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import ItemCard from './components/ItemCard';
import { plants } from './data/plants';

export default function App() {
  return (
    <View style={styles.screen}>
      <View style={styles.header}>
        <Text style={styles.title}>My Plants</Text>
        <Text style={styles.count}>{plants.length} plants</Text>
      </View>
      <Text style={styles.welcome}>Welcome! Keep track of your plants in one place.</Text>

      <ScrollView contentContainerStyle={styles.list}>
        {plants.map((item) => (
          <ItemCard
            key={item.id}
            name={item.name}
            status={item.status}
            needsAttention={item.needsAttention}
          />
        ))}
      </ScrollView>
      <StatusBar style="dark" />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#f3f8f4',
    paddingTop: 48,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingTop: 16,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: '#1f3d2b',
  },
  count: {
    fontSize: 14,
    color: '#5b6f61',
  },
  welcome: {
    paddingHorizontal: 16,
    paddingTop: 4,
    paddingBottom: 16,
    fontSize: 14,
    color: '#5b6f61',
  },
  list: {
    paddingHorizontal: 16,
  },
});
