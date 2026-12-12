import { useContext, useEffect, useState } from 'react';
import {
  View,
  Text,
  Image,
  TextInput,
  FlatList,
  Pressable,
  Switch,
  ActivityIndicator,
  StyleSheet,
} from 'react-native';

import { TemaContext } from '../TemaContext';

const API_URL = 'https://dummyjson.com/recipes/meal-type/Dinner?limit=0';

export default function ListeScreen({ navigation }) {
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [search, setSearch] = useState('');   // arama kutusundaki metin
  const { koyu, tema, degistir } = useContext(TemaContext);
  const yazi = { color: tema.yazi };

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
      onPress={() => navigation.navigate('Detay', { tarif: item })}
    >
      <Image source={{ uri: item.image }} style={styles.image} />
      <View style={styles.info}>
        <Text style={[styles.name, yazi]}>{item.name}</Text>
        <Text style={yazi}>Zorluk: {item.difficulty}</Text>
        <Text style={yazi}>⏱ {item.prepTimeMinutes + item.cookTimeMinutes} dk</Text>
      </View>
    </Pressable>
  );

  return (
    <View style={[styles.container, { backgroundColor: tema.arkaplan }]}>
      <View style={styles.temaSatiri}>
        <Text style={yazi}>Koyu tema</Text>
        <Switch value={koyu} onValueChange={degistir} />
      </View>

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
            style={[styles.searchInput, { color: tema.yazi, borderColor: tema.cizgi }]}
            placeholder="Tarif ara..."
            placeholderTextColor="gray"
            value={search}
            onChangeText={setSearch}
          />
          <FlatList
            data={filteredRecipes}
            keyExtractor={(item) => String(item.id)}
            renderItem={renderItem}
            ItemSeparatorComponent={() => (
              <View style={[styles.separator, { backgroundColor: tema.cizgi }]} />
            )}
          />
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  loader: { marginTop: 40 },
  temaSatiri: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingTop: 8,
  },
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