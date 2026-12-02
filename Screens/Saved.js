
import {
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';

const WEEK_DAYS = [
  { key: 'Pzt', label: 'Pazartesi' },
  { key: 'Sal', label: 'Salı' },
  { key: 'Çar', label: 'Çarşamba' },
  { key: 'Per', label: 'Perşembe' },
  { key: 'Cum', label: 'Cuma' },
  { key: 'Cmt', label: 'Cumartesi' },
  { key: 'Paz', label: 'Pazar' },
];

export default function Saved() {
  return (
    <ScrollView
      style={styles.page}
      contentContainerStyle={styles.content}
    >
      <Text style={styles.subheading}>
        Haftalık menü planım
      </Text>

      <View style={styles.emptyBox}>
        <Text style={styles.emptyIcon}>🍽️</Text>

        <Text style={styles.emptyText}>
          Henüz kayıt yok
        </Text>

        <Text style={styles.hint}>
          Tarifler sekmesinden bir tarif seçip gün
          atayabilirsiniz.
        </Text>
      </View>

      {WEEK_DAYS.map((day) => (
        <View
          key={day.key}
          style={styles.daySection}
        >
          <Text style={styles.dayTitle}>
            {day.label} · 0 tarif
          </Text>

          <Text style={styles.noRecipe}>
            Bu gün için tarif seçilmedi.
          </Text>
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  page: {
    flex: 1,
    backgroundColor: '#f4f6f5',
  },

  content: {
    padding: 14,
    paddingBottom: 30,
    flexGrow: 1,
  },

  subheading: {
    fontSize: 18,
    fontWeight: '700',
    color: '#274d3c',
    marginBottom: 12,
  },

  emptyBox: {
    alignItems: 'center',
    padding: 28,
    marginBottom: 12,
  },

  emptyIcon: {
    fontSize: 40,
    marginBottom: 15,
  },

  emptyText: {
    fontSize: 19,
    color: '#253a2e',
    fontWeight: '700',
  },

  hint: {
    color: '#64748b',
    fontSize: 14,
    textAlign: 'center',
    marginTop: 9,
  },

  daySection: {
    marginBottom: 14,
    backgroundColor: '#fff',
    padding: 12,
    borderRadius: 12,
  },

  dayTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1e7d65',
    marginBottom: 9,
  },

  noRecipe: {
    color: '#8b9d92',
    fontStyle: 'italic',
    marginBottom: 4,
  },
});