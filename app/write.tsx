// app/write.tsx
import { ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';

export default function WriteScreen() {
  return (
    <ScrollView style={styles.container} contentContainerStyle={{ padding: 16 }}>
      <Text style={styles.date}>2025.08.10</Text>

      <TextInput
        placeholder="글을 입력해 주세요"
        multiline
        style={styles.editor}
      />

      {/* 이미지 영역 자리만 잡아둠 */}
      <View style={styles.imageBox}>
        <Text style={{ color: '#8aa' }}>이미지 미리보기</Text>
      </View>

      {/* 하단 툴바 모양만 */}
      <View style={styles.toolbar}>
        <Text>🕒</Text>
        <Text>📷</Text>
        <Text>😊</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  date: { fontSize: 16, fontWeight: '600', marginBottom: 12 },
  editor: {
    minHeight: 160, borderRadius: 12, padding: 12,
    backgroundColor: '#d9f1e6',
  },
  imageBox: {
    height: 160, borderRadius: 12, marginTop: 16,
    backgroundColor: '#cfe9e0', justifyContent: 'center', alignItems: 'center',
  },
  toolbar: {
    marginTop: 12, flexDirection: 'row', gap: 16,
  },
});
