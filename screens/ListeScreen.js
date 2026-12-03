import { useEffect, useState } from 'react';
import {
  View,
  Text,
  Image,
  TextInput,
  FlatList,
  Pressable,
  ActivityIndicator,
  StyleSheet,
} from 'react-native';

const API_URL = 'https://dummyjson.com/recipes/meal-type/Dinner?limit=0';

export default function ListeScreen({ navigation }) {
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [search, setSearch] = useState('');   // arama kutusundaki metin

  const loadRecipes = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch(API_URL);
      if (!response.ok) {
        throw new Error(`Sunucu hatası: ${response.status}`);
      }
      const json = await response.json();
      setRecipes(json.recipes);
    } catch (e) {
      console.log(e);
      setError('Tarifler yüklenemedi. İnterneti kontrol edin.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadRecipes();
  }, []);

  const filteredRecipes = recipes.filter((recipe) =>
    recipe.name.toLowerCase().includes(search.toLowerCase())
  );

  const renderItem = ({ item }) => (
    <Pressable
      style={styles.row}
      onPress={() => navigation.navigate('Detay', { ad: item.name })}
    >
      <Image source={{ uri: item.image }} style={styles.image} />
      <View style={styles.info}>
        <Text style={styles.name}>{item.name}</Text>
        <Text>Zorluk: {item.difficulty}</Text>
        <Text>⏱ {item.prepTimeMinutes + item.cookTimeMinutes} dk</Text>
      </View>
    </Pressable>
  );

  return (
    <View style={styles.container}>
      {loading && <ActivityIndicator size="large" style={styles.loader} />}

      {error && (
        <View style={styles.errorBox}>
          <Text style={styles.errorText}>{error}</Text>
          <Pressable style={styles.retryButton} onPress={loadRecipes}>
            <Text style={styles.retryText}>Tekrar dene</Text>
          </Pressable>
        </View>
      )}

      {!loading && !error && (
        <>
          <TextInput
            style={styles.searchInput}
            placeholder="Tarif ara..."
            value={search}
            onChangeText={setSearch}
          />
          <FlatList
            data={filteredRecipes}
            keyExtractor={(item) => String(item.id)}
            renderItem={renderItem}
            ItemSeparatorComponent={() => <View style={styles.separator} />}
          />
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  loader: { marginTop: 40 },
  searchInput: {
    margin: 12,
    padding: 10,
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
  },
  row: { flexDirection: 'row', padding: 12, alignItems: 'center' },
  image: { width: 80, height: 80, borderRadius: 8 },
  info: { flex: 1, marginLeft: 12 },
  name: { fontSize: 16, fontWeight: 'bold', marginBottom: 4 },
  separator: { height: 1, backgroundColor: '#ddd' },
  errorBox: { margin: 16, padding: 16, backgroundColor: '#fdecea', borderRadius: 8 },
  errorText: { color: '#b71c1c', marginBottom: 12 },
  retryButton: { backgroundColor: 'tomato', padding: 10, borderRadius: 6, alignItems: 'center' },
  retryText: { color: 'white', fontWeight: 'bold' },
});