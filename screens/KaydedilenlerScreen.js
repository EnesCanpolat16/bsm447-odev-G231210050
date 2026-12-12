import { useContext, useEffect, useState } from 'react';
import { View, Text, SectionList, Pressable, StyleSheet } from 'react-native';
import { useIsFocused } from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { TemaContext } from '../TemaContext';

const GUNLER = ['Pzt', 'Sal', 'Çar', 'Per', 'Cum', 'Cmt', 'Paz'];

export default function KaydedilenlerScreen({ navigation }) {
  const [kayitlar, setKayitlar] = useState([]);
  const odakta = useIsFocused();   // bu sekme şu an açık mı
  const { tema } = useContext(TemaContext);
  const yazi = { color: tema.yazi };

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
      style={[styles.row, { borderBottomColor: tema.cizgi }]}
      onPress={() => navigation.navigate('Detay', { tarif: item })}
    >
      <Text style={[styles.name, yazi]}>{item.name}</Text>
      <Text style={yazi}>⏱ {item.prepTimeMinutes + item.cookTimeMinutes} dk</Text>
    </Pressable>
  );

  if (kayitlar.length === 0) {
    return (
      <View style={[styles.center, { backgroundColor: tema.arkaplan }]}>
        <Text style={yazi}>Henüz kayıtlı tarif yok</Text>
      </View>
    );
  }

  return (
    <SectionList
      style={{ backgroundColor: tema.arkaplan }}
      sections={bolumler}
      keyExtractor={(item) => String(item.id)}
      renderItem={renderItem}
      renderSectionHeader={({ section }) => (
        <Text style={[styles.baslik, yazi, { backgroundColor: tema.kart }]}>
          {section.title}
        </Text>
      )}
    />
  );
}

const styles = StyleSheet.create({
  center: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  baslik: {
    fontSize: 18,
    fontWeight: 'bold',
    padding: 8,
  },
  row: { padding: 12, borderBottomWidth: 1 },
  name: { fontSize: 16, fontWeight: 'bold' },
});
