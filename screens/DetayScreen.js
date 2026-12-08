import { useEffect, useState } from 'react';
import { ScrollView, Text, Button, StyleSheet } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function DetayScreen({ route }) {
  const { tarif } = route.params;   // Liste'den gelen tüm tarif kaydı
  const [kayitli, setKayitli] = useState(false);

  useEffect(() => {
    const kontrolEt = async () => {
      const eski = await AsyncStorage.getItem('kayitlar');
      const liste = eski ? JSON.parse(eski) : [];
      setKayitli(liste.some((k) => k.id === tarif.id));
    };
    kontrolEt();
  }, []);

  const degistir = async () => {
    const eski = await AsyncStorage.getItem('kayitlar');
    let liste = eski ? JSON.parse(eski) : [];

    if (kayitli) {
      liste = liste.filter((k) => k.id !== tarif.id);
    } else {
      liste.push(tarif);
    }

    await AsyncStorage.setItem('kayitlar', JSON.stringify(liste));
    setKayitli(!kayitli);
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>{tarif.name}</Text>
      <Text style={styles.line}>Mutfak: {tarif.cuisine}</Text>
      <Text style={styles.line}>Hazırlık: {tarif.prepTimeMinutes} dk</Text>
      <Text style={styles.line}>Pişirme: {tarif.cookTimeMinutes} dk</Text>
      <Text style={styles.line}>Porsiyon: {tarif.servings} kişilik</Text>

      <Button
        title={kayitli ? 'Kaydedilenlerden çıkar' : 'Kaydet'}
        onPress={degistir}
      />

      <Text style={styles.section}>Malzemeler</Text>
      {tarif.ingredients.map((malzeme, index) => (
        <Text key={index} style={styles.line}>• {malzeme}</Text>
      ))}

      <Text style={styles.section}>Yapılışı</Text>
      {tarif.instructions.map((adim, index) => (
        <Text key={index} style={styles.line}>{index + 1}. {adim}</Text>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 16 },
  title: { fontSize: 22, fontWeight: 'bold', marginBottom: 12 },
  section: { fontSize: 18, fontWeight: 'bold', marginTop: 16, marginBottom: 8 },
  line: { fontSize: 16, marginBottom: 6 },
});
