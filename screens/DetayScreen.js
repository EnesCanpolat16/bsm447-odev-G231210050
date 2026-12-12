import { useContext, useEffect, useState } from 'react';
import { ScrollView, View, Text, Button, Pressable, StyleSheet } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

import { TemaContext } from '../TemaContext';

const GUNLER = ['Pzt', 'Sal', 'Çar', 'Per', 'Cum', 'Cmt', 'Paz'];

export default function DetayScreen({ route }) {
  const { tarif } = route.params;   // Liste'den gelen tüm tarif kaydı
  const { tema } = useContext(TemaContext);
  const yazi = { color: tema.yazi };
  const [kayitli, setKayitli] = useState(false);
  const [gun, setGun] = useState('Pzt');   // seçili gün

  useEffect(() => {
    const kontrolEt = async () => {
      const eski = await AsyncStorage.getItem('kayitlar');
      const liste = eski ? JSON.parse(eski) : [];
      const kayit = liste.find((k) => k.id === tarif.id);
      if (kayit) {
        setKayitli(true);
        setGun(kayit.gun);
      }
    };
    kontrolEt();
  }, []);

  const degistir = async () => {
    const eski = await AsyncStorage.getItem('kayitlar');
    let liste = eski ? JSON.parse(eski) : [];

    if (kayitli) {
      liste = liste.filter((k) => k.id !== tarif.id);
    } else {
      liste.push({ ...tarif, gun });
    }

    await AsyncStorage.setItem('kayitlar', JSON.stringify(liste));
    setKayitli(!kayitli);
  };

  return (
    <ScrollView
      style={{ backgroundColor: tema.arkaplan }}
      contentContainerStyle={styles.container}
    >
      <Text style={[styles.title, yazi]}>{tarif.name}</Text>
      <Text style={[styles.line, yazi]}>Mutfak: {tarif.cuisine}</Text>
      <Text style={[styles.line, yazi]}>Hazırlık: {tarif.prepTimeMinutes} dk</Text>
      <Text style={[styles.line, yazi]}>Pişirme: {tarif.cookTimeMinutes} dk</Text>
      <Text style={[styles.line, yazi]}>Porsiyon: {tarif.servings} kişilik</Text>

      {kayitli ? (
        <Text style={[styles.line, yazi]}>Gün: {gun}</Text>
      ) : (
        <View style={styles.gunler}>
          {GUNLER.map((g) => (
            <Pressable
              key={g}
              style={[styles.chip, gun === g ? styles.secili : null]}
              onPress={() => setGun(g)}
            >
              <Text style={gun === g ? styles.seciliYazi : yazi}>{g}</Text>
            </Pressable>
          ))}
        </View>
      )}

      <Button
        title={kayitli ? 'Kaydedilenlerden çıkar' : 'Kaydet'}
        onPress={degistir}
      />

      <Text style={[styles.section, yazi]}>Malzemeler</Text>
      {tarif.ingredients.map((malzeme, index) => (
        <Text key={index} style={[styles.line, yazi]}>• {malzeme}</Text>
      ))}

      <Text style={[styles.section, yazi]}>Yapılışı</Text>
      {tarif.instructions.map((adim, index) => (
        <Text key={index} style={[styles.line, yazi]}>{index + 1}. {adim}</Text>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 16 },
  title: { fontSize: 22, fontWeight: 'bold', marginBottom: 12 },
  section: { fontSize: 18, fontWeight: 'bold', marginTop: 16, marginBottom: 8 },
  line: { fontSize: 16, marginBottom: 6 },
  gunler: { flexDirection: 'row', flexWrap: 'wrap', marginTop: 8, marginBottom: 8 },
  chip: {
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 16,
    marginRight: 6,
    marginBottom: 6,
  },
  secili: { backgroundColor: 'tomato', borderColor: 'tomato' },
  seciliYazi: { color: 'white' },
});
