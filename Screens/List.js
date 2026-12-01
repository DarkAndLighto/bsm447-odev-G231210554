
import { useEffect, useState } from 'react';

import {
  ActivityIndicator,
  FlatList,
  Image,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';

const API_URL = 'https://dummyjson.com/recipes?limit=25&skip=0';

export default function List({ navigation }) {
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [search, setSearch] = useState('');

  async function loadRecipes() {
    setLoading(true);
    setError('');

    try {
      const response = await fetch(API_URL);

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }

      const data = await response.json();

      if (!Array.isArray(data.recipes)) {
        throw new Error('Invalid API response');
      }

      setRecipes(data.recipes);
    } catch (err) {
      setError(
        'Bağlantı yok veya tarifler yüklenemedi. İnternet bağlantınızı kontrol edin.'
      );
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadRecipes();
  }, []);

  const filteredRecipes = recipes.filter((recipe) =>
    recipe.name
      .toLocaleLowerCase('tr-TR')
      .includes(search.trim().toLocaleLowerCase('tr-TR'))
  );

  function renderRecipe({ item }) {
    const totalMinutes =
      item.prepTimeMinutes + item.cookTimeMinutes;

    return (
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={`${item.name} tarifinin detayını aç`}
        onPress={() =>
          navigation.navigate('Detay', { recipe: item })
        }
        style={({ pressed }) => [
          styles.card,
          pressed && styles.pressed,
        ]}
      >
        <Image
          source={{ uri: item.image }}
          style={styles.photo}
        />

        <View style={styles.recipeInfo}>
          <Text style={styles.name}>{item.name}</Text>

          <Text style={styles.secondary}>
            Zorluk: {item.difficulty}
          </Text>

          <Text style={styles.secondary}>
            ⏱ {totalMinutes} dk
          </Text>
        </View>

        <Text style={styles.arrow}>›</Text>
      </Pressable>
    );
  }

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator
          size="large"
          color="#1e7d65"
        />
        <Text style={styles.hint}>Yükleniyor...</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.center}>
        <Text style={styles.error}>{error}</Text>

        <Pressable
          style={styles.retryButton}
          onPress={loadRecipes}
        >
          <Text style={styles.retryText}>Tekrar dene</Text>
        </Pressable>
      </View>
    );
  }

  return (
    <View style={styles.page}>
      <TextInput
        style={styles.search}
        placeholder="Tarif ara..."
        placeholderTextColor="#64748b"
        value={search}
        onChangeText={setSearch}
        autoCorrect={false}
        autoCapitalize="none"
        accessibilityLabel="Tarif ara"
      />

      <FlatList
        data={filteredRecipes}
        keyExtractor={(item) => String(item.id)}
        renderItem={renderRecipe}
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={styles.listContent}
        ListEmptyComponent={
          <Text style={styles.empty}>
            Sonuç bulunamadı.
          </Text>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  page: {
    flex: 1,
    backgroundColor: '#f4f6f5',
    padding: 12,
  },

  search: {
    backgroundColor: '#fff',
    borderColor: '#d9e2de',
    borderWidth: 1,
    borderRadius: 12,
    fontSize: 16,
    color: '#152520',
    padding: 14,
    marginBottom: 12,
  },

  listContent: {
    paddingBottom: 24,
    flexGrow: 1,
  },

  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    marginBottom: 12,
    padding: 12,
    flexDirection: 'row',
    alignItems: 'center',
  },

  pressed: {
    opacity: 0.7,
  },

  photo: {
    width: 90,
    height: 90,
    borderRadius: 9,
    backgroundColor: '#e4e9e7',
  },

  recipeInfo: {
    flex: 1,
    marginLeft: 12,
  },

  name: {
    fontSize: 17,
    fontWeight: '700',
    color: '#14251e',
    marginBottom: 7,
  },

  secondary: {
    fontSize: 14,
    color: '#526158',
    marginTop: 2,
  },

  arrow: {
    color: '#84968b',
    fontSize: 32,
    paddingHorizontal: 4,
  },

  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
    backgroundColor: '#f4f6f5',
  },

  hint: {
    marginTop: 12,
    fontSize: 16,
    color: '#526158',
  },

  error: {
    textAlign: 'center',
    color: '#b42318',
    fontSize: 16,
    marginBottom: 16,
  },

  retryButton: {
    backgroundColor: '#1e7d65',
    borderRadius: 10,
    paddingHorizontal: 25,
    paddingVertical: 13,
  },

  retryText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 16,
  },

  empty: {
    textAlign: 'center',
    marginTop: 30,
    color: '#64748b',
    fontSize: 16,
  },
});