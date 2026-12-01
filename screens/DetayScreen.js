import { View, Text, StyleSheet } from 'react-native';

export default function DetayScreen({ route }) {
  const { ad } = route.params;

  return (
    <View style={styles.container}>
      <Text>Detay: {ad}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center' },
});