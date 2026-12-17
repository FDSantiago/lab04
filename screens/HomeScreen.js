import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import ItemCard from '../components/ItemCard';
import { plants } from '../data/plants';

export default function HomeScreen({ navigation }) {
  return (
    <SafeAreaView style={styles.screen}>
      <View style={styles.header}>
        <Text style={styles.title}>My Plants</Text>
        <Text style={styles.count}>{plants.length} plants</Text>
      </View>
      <Text style={styles.welcome}>Welcome! Tap a plant to see its details.</Text>

      <ScrollView contentContainerStyle={styles.list}>
        {plants.map((item) => (
          <Pressable
            key={item.id}
            onPress={() => navigation.navigate('Detail', { item })}
            style={({ pressed }) => pressed && styles.pressed}
          >
            <ItemCard name={item.name} status={item.status} needsAttention={item.needsAttention} />
          </Pressable>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#f3f8f4',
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
  pressed: {
    opacity: 0.6,
  },
});
