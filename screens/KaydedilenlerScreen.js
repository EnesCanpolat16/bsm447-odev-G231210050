import { View, Text, StyleSheet } from 'react-native';

export default function KaydedilenlerScreen() {
  return (
    <View style={styles.container}>
      <Text>Kaydedilenler ekranı</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center' },
});