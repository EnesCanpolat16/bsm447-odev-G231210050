import { View, Text, Button, StyleSheet } from 'react-native';

export default function ListeScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <Text>Liste ekranı</Text>
      <Button
        title="Detaya git"
        onPress={() => navigation.navigate('Detay', { ad: 'Deneme tarifi' })}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center' },
});