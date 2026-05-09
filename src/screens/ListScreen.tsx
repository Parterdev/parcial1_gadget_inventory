import React, {useCallback, useMemo, useState} from 'react';
import {
  ActivityIndicator,
  FlatList,
  StatusBar,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import {useFocusEffect} from '@react-navigation/native';
import {NativeStackScreenProps} from '@react-navigation/native-stack';
import {SafeAreaView} from 'react-native-safe-area-context';

import {
  AppHeader,
  EmptyState,
  FloatingActionButton,
  GadgetCard,
  SearchBar,
} from '../components';
import {useAppTheme} from '../context';
import {RootStackParamList} from '../navigation';
import {getGadgets} from '../services';
import {Gadget} from '../types';
import {normalizeText} from '../utils';
import {fontSize, fontWeight, radius, spacing} from '../styles/appStyles';

type ListScreenProps = NativeStackScreenProps<RootStackParamList, 'List'>;

export function ListScreen({
  navigation,
}: ListScreenProps): React.JSX.Element {
  const {colors, isDarkMode} = useAppTheme();

  const [gadgets, setGadgets] = useState<Gadget[]>([]);
  const [searchText, setSearchText] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const loadGadgets = async (): Promise<void> => {
    try {
      setIsLoading(true);

      const storedGadgets = await getGadgets();
      setGadgets(storedGadgets);
    } catch (error) {
      console.log('Error loading gadgets:', error);
    } finally {
      setIsLoading(false);
    }
  };

  useFocusEffect(
    useCallback(() => {
      loadGadgets();
    }, []),
  );

  const filteredGadgets = useMemo(() => {
    const query = normalizeText(searchText);

    if (!query) {
      return gadgets;
    }

    return gadgets.filter(gadget => {
      const name = normalizeText(gadget.name);
      const brand = normalizeText(gadget.brand);

      return name.includes(query) || brand.includes(query);
    });
  }, [gadgets, searchText]);

  const hasGadgets = gadgets.length > 0;
  const hasSearchText = searchText.trim().length > 0;
  const hasFilteredGadgets = filteredGadgets.length > 0;

  const summaryTitle = hasSearchText
    ? `${filteredGadgets.length} resultado${
        filteredGadgets.length === 1 ? '' : 's'
      } encontrado${filteredGadgets.length === 1 ? '' : 's'}`
    : `${gadgets.length} gadget${
        gadgets.length === 1 ? '' : 's'
      } registrado${gadgets.length === 1 ? '' : 's'}`;

  const summaryLabel = hasSearchText
    ? `BÚSQUEDA: "${searchText}"`
    : 'TOTAL EN INVENTARIO';

  return (
    <SafeAreaView
      edges={['top', 'left', 'right']}
      style={[
        styles.safeArea,
        {
          backgroundColor: colors.primaryDark,
        },
      ]}>
      <StatusBar
        backgroundColor={colors.primaryDark}
        barStyle={isDarkMode ? 'light-content' : 'light-content'}
      />

      <View
        style={[
          styles.container,
          {
            backgroundColor: colors.background,
          },
        ]}>
        <AppHeader
          title="Mis gadgets"
          subtitle="Controla tu inventario tecnológico"
        />

        <View
          style={[
            styles.content,
            {
              backgroundColor: colors.background,
            },
          ]}>
          <View
            style={[
              styles.summaryCard,
              {
                backgroundColor: colors.surface,
                borderColor: colors.border,
              },
            ]}>
            <View style={styles.summaryInfo}>
              <Text
                style={[
                  styles.summaryLabel,
                  {
                    color: colors.textMuted,
                  },
                ]}>
                {summaryLabel}
              </Text>

              <Text
                style={[
                  styles.summaryTitle,
                  {
                    color: colors.text,
                  },
                ]}>
                {summaryTitle}
              </Text>
            </View>

            <View
              style={[
                styles.summaryBadge,
                {
                  backgroundColor: colors.primaryLight,
                },
              ]}>
              <Text
                style={[
                  styles.summaryBadgeText,
                  {
                    color: colors.primary,
                  },
                ]}>
                {hasSearchText ? filteredGadgets.length : gadgets.length}
              </Text>
            </View>
          </View>

          <SearchBar
            value={searchText}
            placeholder="Buscar por nombre o marca..."
            onChangeText={setSearchText}
            onClear={() => setSearchText('')}
          />

          <Text
            style={[
              styles.sectionLabel,
              {
                color: colors.textMuted,
              },
            ]}>
            {hasSearchText ? 'RESULTADOS DE BÚSQUEDA' : 'AGREGADOS RECIENTEMENTE'}
          </Text>

          {isLoading ? (
            <View style={styles.loadingContainer}>
              <ActivityIndicator size="large" color={colors.primary} />
              <Text
                style={[
                  styles.loadingText,
                  {
                    color: colors.textMuted,
                  },
                ]}>
                Cargando inventario...
              </Text>
            </View>
          ) : null}

          {!isLoading && !hasGadgets ? (
            <EmptyState
              icon="📦"
              title="Aún no tienes gadgets registrados"
              description="Presiona el botón + para agregar tu primer producto tecnológico al inventario."
            />
          ) : null}

          {!isLoading && hasGadgets && !hasFilteredGadgets ? (
            <EmptyState
              icon="🔎"
              title="No se encontraron gadgets"
              description={`No existen resultados para "${searchText}". Intenta buscar por otro nombre o marca.`}
            />
          ) : null}

          {!isLoading && hasFilteredGadgets ? (
            <FlatList
              data={filteredGadgets}
              keyExtractor={item => item.id}
              renderItem={({item}) => (
                <GadgetCard
                  gadget={item}
                  onPress={() =>
                    navigation.navigate('Detail', {
                      gadgetId: item.id,
                    })
                  }
                />
              )}
              showsVerticalScrollIndicator={false}
              contentContainerStyle={styles.listContent}
            />
          ) : null}
        </View>

        <FloatingActionButton onPress={() => navigation.navigate('Form')} />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },
  container: {
    flex: 1,
  },
  content: {
    flex: 1,
    padding: spacing.md,
  },
  summaryCard: {
    borderWidth: 1,
    borderRadius: radius.lg,
    padding: spacing.md,
    marginBottom: spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  summaryInfo: {
    flex: 1,
    paddingRight: spacing.md,
  },
  summaryLabel: {
    fontSize: fontSize.xs,
    fontWeight: fontWeight.bold,
    letterSpacing: 1.5,
    marginBottom: spacing.xs,
  },
  summaryTitle: {
    fontSize: fontSize.md,
    fontWeight: fontWeight.bold,
  },
  summaryBadge: {
    width: 48,
    height: 48,
    borderRadius: radius.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  summaryBadgeText: {
    fontSize: fontSize.lg,
    fontWeight: fontWeight.bold,
  },
  sectionLabel: {
    fontSize: fontSize.xs,
    fontWeight: fontWeight.bold,
    letterSpacing: 2,
    marginBottom: spacing.md,
  },
  listContent: {
    paddingBottom: 120,
  },
  loadingContainer: {
    paddingVertical: spacing.xxl,
    alignItems: 'center',
  },
  loadingText: {
    marginTop: spacing.md,
    fontSize: fontSize.sm,
  },
});