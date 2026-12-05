
import {
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';

import {
  useSavedRecipes,
  WEEK_DAYS,
} from '../Context/SavedRecipesContext';

export default function Saved({ navigation }) {
  const { savedRecipes, storageError } = useSavedRecipes();

  return (
    <ScrollView
      style={styles.page}
      contentContainerStyle={styles.content}
    >
      <Text style={styles.subheading}>
        Haftalık menü planım
      </Text>

      {storageError ? (
        <Text style={styles.error}>{storageError}</Text>
      ) : null}

      {savedRecipes.length === 0 ? (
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
      ) : (
        WEEK_DAYS.map((day) => {
          const dayRecipes = savedRecipes.filter(
            (entry) => entry.day === day.key
          );

          return (
            <View key={day.key} style={styles.daySection}>
              <Text style={styles.dayTitle}>
                {day.label} · {dayRecipes.length} tarif
              </Text>

              {dayRecipes.length === 0 ? (
                <Text style={styles.noRecipe}>
                  Bu gün için tarif seçilmedi.
                </Text>
              ) : (
                dayRecipes.map(({ recipe }) => (
                  <Pressable
                    key={String(recipe.id)}
                    style={({ pressed }) => [
                      styles.card,
                      pressed && styles.pressed,
                    ]}
                    accessibilityRole="button"
                    onPress={() =>
                      navigation.navigate('Detay', { recipe })
                    }
                  >
                    <Image
                      style={styles.photo}
                      source={{ uri: recipe.image }}
                    />

                    <View style={styles.details}>
                      <Text style={styles.name}>
                        {recipe.name}
                      </Text>

                      <Text style={styles.time}>
                        ⏱ {recipe.prepTimeMinutes +
                          recipe.cookTimeMinutes} dk
                      </Text>
                    </View>

                    <Text style={styles.arrow}>›</Text>
                  </Pressable>
                ))
              )}
            </View>
          );
        })
      )}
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
    justifyContent: 'center',
    flex: 1,
    padding: 40,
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

  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f6f9f7',
    borderRadius: 10,
    padding: 9,
    marginBottom: 8,
  },

  pressed: {
    opacity: 0.7,
  },

  photo: {
    width: 62,
    height: 62,
    borderRadius: 8,
    backgroundColor: '#e0e7e3',
  },

  details: {
    flex: 1,
    marginLeft: 11,
  },

  name: {
    fontSize: 15,
    fontWeight: '700',
    color: '#22382c',
  },

  time: {
    fontSize: 13,
    color: '#63776b',
    marginTop: 4,
  },

  arrow: {
    fontSize: 27,
    color: '#8ba899',
  },

  error: {
    color: '#b42318',
    marginBottom: 12,
  },
});
