import { ScrollView, Text, StyleSheet } from 'react-native';

export default function DetayScreen({ route }) {
  const { tarif } = route.params;   // Liste'den gelen tüm tarif kaydı

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>{tarif.name}</Text>
      <Text style={styles.line}>Mutfak: {tarif.cuisine}</Text>
      <Text style={styles.line}>Hazırlık: {tarif.prepTimeMinutes} dk</Text>
      <Text style={styles.line}>Pişirme: {tarif.cookTimeMinutes} dk</Text>
      <Text style={styles.line}>Porsiyon: {tarif.servings} kişilik</Text>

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
