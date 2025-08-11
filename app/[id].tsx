// app/[id].tsx
import { useLocalSearchParams } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';

export default function Detail() {
  const { id } = useLocalSearchParams();
  return (
    <View style={styles.container}>
      <Text>일기 상세 화면 (id: {String(id)})</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center' },
});
