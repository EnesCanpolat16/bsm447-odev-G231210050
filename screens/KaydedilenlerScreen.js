import { useEffect, useState } from 'react';
import { View, Text, SectionList, Pressable, StyleSheet } from 'react-native';
import { useIsFocused } from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';

const GUNLER = ['Pzt', 'Sal', 'Çar', 'Per', 'Cum', 'Cmt', 'Paz'];

export default function KaydedilenlerScreen({ navigation }) {
  const [kayitlar, setKayitlar] = useState([]);
  const odakta = useIsFocused();   // bu sekme şu an açık mı

  const yukle = async () => {
    const metin = await AsyncStorage.getItem('kayitlar');
    setKayitlar(metin ? JSON.parse(metin) : []);
  };

  useEffect(() => {
    yukle();
  }, [odakta]);

  // her gün için bir bölüm, tarifi olmayan günler çıkarılır
  const bolumler = GUNLER
    .map((g) => ({ title: g, data: kayitlar.filter((k) => k.gun === g) }))
    .filter((b) => b.data.length > 0);

  const renderItem = ({ item }) => (
    <Pressable
      style={styles.row}
      onPress={() => navigation.navigate('Detay', { tarif: item })}
    >
      <Text style={styles.name}>{item.name}</Text>
      <Text>⏱ {item.prepTimeMinutes + item.cookTimeMinutes} dk</Text>
    </Pressable>
  );

  if (kayitlar.length === 0) {
    return (
      <View style={styles.center}>
        <Text>Henüz kayıtlı tarif yok</Text>
      </View>
    );
  }

  return (
    <SectionList
      sections={bolumler}
      keyExtractor={(item) => String(item.id)}
      renderItem={renderItem}
      renderSectionHeader={({ section }) => (
        <Text style={styles.baslik}>{section.title}</Text>
      )}
    />
  );
}

const styles = StyleSheet.create({
  center: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  baslik: {
    fontSize: 18,
    fontWeight: 'bold',
    backgroundColor: '#eee',
    padding: 8,
  },
  row: { padding: 12, borderBottomWidth: 1, borderBottomColor: '#ddd' },
  name: { fontSize: 16, fontWeight: 'bold' },
});
