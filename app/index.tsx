// app/index.tsx
import { useRouter } from 'expo-router';
import { Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function MonthView() {
  const router = useRouter();

  // 샘플 일기 리스트
  const diaryList = [
    {
      id: '1',
      date: '2025.08.10',
      image: require('../assets/sample1.png'),
      content: '今日は朝からとてもいい天気だったので、久しぶりに近くの公園まで散歩に行くことにしました。空は澄んでどこまでも青く澄みわたり、風も心地よく吹いていました。公園に着くと、子どもたちが元気に遊んでいて、その笑い声がとても明るく響いていました。',
    },
    {
      id: '2',
      date: '2025.08.10',
      image: require('../assets/sample2.png'),
      content: '最近買ったお気に入りのイヤホンで音楽を聴きながら歩いていたら、季節の花の香りがしてとても癒されました。',
    },
  ];

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.scroll}>
        {diaryList.map((item) => (
          <TouchableOpacity
            key={item.id}
            style={styles.card}
            onPress={() => router.push(`/${item.id}`)}
          >
            <Text style={styles.date}>{item.date}</Text>
            <Image source={item.image} style={styles.image} />
            <Text style={styles.content} numberOfLines={5}>
              {item.content}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* + 버튼 (글쓰기 이동) */}
      <TouchableOpacity style={styles.fab} onPress={() => router.push('/write')}>
        <Text style={styles.fabPlus}>＋</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  scroll: { padding: 12, paddingBottom: 80 },
  card: {
    backgroundColor: '#dcf5e8',
    borderRadius: 16,
    padding: 12,
    marginBottom: 16,
    overflow: 'hidden',
  },
  date: { fontSize: 14, fontWeight: 'bold', marginBottom: 8 },
  image: { width: '100%', height: 160, borderRadius: 12, marginBottom: 8 },
  content: { fontSize: 14, lineHeight: 20, color: '#333' },
  fab: {
    position: 'absolute',
    right: 20,
    bottom: 28,
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#222',
    justifyContent: 'center',
    alignItems: 'center',
  },
  fabPlus: {
    color: '#fff',
    fontSize: 28,
    lineHeight: 28,
    marginTop: -2,
  },
});
