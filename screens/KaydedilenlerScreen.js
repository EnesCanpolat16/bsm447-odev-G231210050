import { useEffect, useState } from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';
import { useIsFocused } from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function KaydedilenlerScreen() {
  const [kayitlar, setKayitlar] = useState([]);
  const odakta = useIsFocused();   // bu sekme şu an açık mı

  const yukle = async () => {
    const metin = await AsyncStorage.getItem('kayitlar');
    setKayitlar(metin ? JSON.parse(metin) : []);
  };

  useEffect(() => {
    yukle();
  }, [odakta]);   // sekmeye her gelişte yeniden okur

  const renderItem = ({ item }) => (
    <View style={styles.row}>
      <Text style={styles.name}>{item.name}</Text>
      <Text>⏱ {item.prepTimeMinutes + item.cookTimeMinutes} dk</Text>
    </View>
  );

  return (
    <View style={styles.container}>
      {kayitlar.length === 0 && (
        <Text style={styles.bos}>Henüz kayıtlı tarif yok</Text>
      )}
      <FlatList
        data={kayitlar}
        keyExtractor={(item) => String(item.id)}
        renderItem={renderItem}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  bos: { margin: 16, fontSize: 16 },
  row: { padding: 16 },
  name: { fontSize: 16, fontWeight: 'bold', marginBottom: 4 },
  separator: { height: 1, backgroundColor: '#ddd' },
});
