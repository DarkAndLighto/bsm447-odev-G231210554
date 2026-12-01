
import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';

export default function Details({ route }) {
  const { recipe } = route.params;

  const totalTime =
    recipe.prepTimeMinutes + recipe.cookTimeMinutes;

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.scrollContent}
    >
      <View style={styles.content}>
        <Text style={styles.title}>
          {recipe.name}
        </Text>

        {/* RECIPE IMAGE */}

        <Image
          source={{ uri: recipe.image }}
          style={styles.image}
          resizeMode="cover"
        />

        {/* RECIPE INFORMATION */}

        <View style={styles.infoCard}>
          <Text style={styles.sectionTitle}>
            Tarif Bilgileri
          </Text>

          <Text style={styles.info}>
            Zorluk: {recipe.difficulty}
          </Text>

          <Text style={styles.info}>
            Hazırlık süresi: {recipe.prepTimeMinutes} dk
          </Text>

          <Text style={styles.info}>
            Pişirme süresi: {recipe.cookTimeMinutes} dk
          </Text>

          <Text style={styles.info}>
            Toplam süre: {totalTime} dk
          </Text>

          <Text style={styles.info}>
            Porsiyon: {recipe.servings}
          </Text>

          <Text style={styles.info}>
            Mutfak: {recipe.cuisine}
          </Text>
        </View>

        {/* INGREDIENTS */}

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>
            Malzemeler
          </Text>

          {recipe.ingredients.map((ingredient, index) => (
            <Text
              key={`${index}-${ingredient}`}
              style={styles.listItem}
            >
              • {ingredient}
            </Text>
          ))}
        </View>

        {/* COOKING INSTRUCTIONS */}

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>
            Hazırlanışı
          </Text>

          {recipe.instructions.map((instruction, index) => (
            <Text
              key={index}
              style={styles.listItem}
            >
              {index + 1}. {instruction}
            </Text>
          ))}
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f4f6f5',
  },

  scrollContent: {
    paddingBottom: 40,
  },

  content: {
    padding: 16,
  },

  title: {
    fontSize: 25,
    fontWeight: '800',
    color: '#172b22',
    marginBottom: 16,
  },

  image: {
    width: '100%',
    height: 250,
    borderRadius: 14,
    backgroundColor: '#ddd',
    marginBottom: 20,
  },

  infoCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 18,
  },

  info: {
    fontSize: 15,
    color: '#45594e',
    marginBottom: 8,
  },

  section: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 18,
  },

  sectionTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#172b22',
    marginBottom: 12,
  },

  listItem: {
    fontSize: 15,
    lineHeight: 24,
    color: '#33463c',
    marginBottom: 9,
  },
});