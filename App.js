import React, { useState } from 'react';
import { 
  StyleSheet, 
  Text, 
  View, 
  FlatList, 
  Image, 
  TouchableOpacity, 
  TextInput, 
  ScrollView, 
  SafeAreaView, 
  StatusBar 
} from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';

// ==========================================
// 1. DATA DESTINASI WISATA (MENGGUNAKAN ONLINE URI - AMAN 100%)
// ==========================================
const DESTINATIONS = [
  {
    id: '1',
    name: 'Toba Caldera',
    location: 'Samosir, North Sumatra',
    price: '$45',
    image: 'https://images.unsplash.com/photo-1517411032315-54ef2cb783bb?w=1000&q=80', 
    description: 'Nikmati keindahan danau vulkanik terbesar di dunia. Menyajikan pemandangan megah jajaran perbukitan hijau Kaldera Toba yang asri dengan udara pegunungan yang sangat menyejukkan.'
  },
  {
    id: '2',
    name: 'Bali Premium Beach',
    location: 'Badung, Bali',
    price: '$120',
    image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=1000&q=80', 
    description: 'Pantai pasir putih eksklusif dengan fasilitas resor bintang lima, sunset emas yang memukau, dan suasana tropis ramah yang menenangkan pikiran.'
  },
  {
    id: '3',
    name: 'Raja Ampat Island',
    location: 'West Papua, Indonesia',
    price: '$250',
    image: 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=1000&q=80', 
    description: 'Surga bawah laut terbaik di dunia dengan gugusan pulau karang (karst) yang tersebar di air laut jernih kristal berwarna hijau toska.'
  },
  {
    id: '4',
    name: 'Labuan Bajo',
    location: 'East Nusa Tenggara',
    price: '$180',
    image: 'https://images.unsplash.com/photo-1583212292454-1fe6229603b7?w=1000&q=80', 
    description: 'Gerbang menuju Taman Nasional Komodo. Saksikan pemandangan spektakuler dari puncak Pulau Padar yang mempertemukan tiga lekukan selat laut bergradasi warna menawan.'
  },
  {
    id: '5',
    name: 'Mount Bromo',
    location: 'East Java, Indonesia',
    price: '$60',
    image: 'https://images.unsplash.com/photo-1589308078059-be1415eab4c3?w=1000&q=80', 
    description: 'Lautan pasir luas yang eksotis berlatar belakang kawah Bromo aktif yang mengeluarkan asap putih mistis dipadu dengan keindahan golden sunrise.'
  },
  {
    id: '6',
    name: 'Derawan Islands',
    location: 'East Kalimantan',
    price: '$150',
    image: 'https://images.unsplash.com/photo-1559128010-7c1ad6e1b6a5?w=1000&q=80', 
    description: 'Destinasi bahari pulau terluar dengan pesona terumbu karang menakjubkan, tempat penangkaran penyu hijau raksasa, dan danau ubur-ubur tanpa sengat.'
  }
];

const PRIMARY_COLOR = '#00b894';

// ==========================================
// 2. KOMPONEN LAYAR (SCREENS)
// ==========================================

function HomeScreen({ navigation, favorites, toggleFavorite }) {
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#ffffff" />
      <View style={styles.header}>
        <View>
          <Text style={styles.headerTitle}>Travel Buddy</Text>
          <Text style={styles.headerSubtitle}>Jelajahi keindahan Indonesia asli</Text>
        </View>
        <TouchableOpacity style={styles.avatarContainer}>
          <Ionicons name="person-circle" size={40} color={PRIMARY_COLOR} />
        </TouchableOpacity>
      </View>

      <FlatList
        data={DESTINATIONS}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContainer}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => {
          const isFav = favorites.some(fav => fav.id === item.id);
          return (
            <TouchableOpacity 
              style={styles.card}
              activeOpacity={0.9}
              onPress={() => navigation.navigate('DetailScreen', { destination: item })}
            >
              <Image source={{ uri: item.image }} style={styles.cardImage} />
              
              <TouchableOpacity 
                style={styles.cardFavoriteBtn}
                onPress={() => toggleFavorite(item)}
              >
                <Ionicons name={isFav ? "heart" : "heart-outline"} size={22} color={isFav ? "#ff7675" : "#fff"} />
              </TouchableOpacity>

              <View style={styles.cardInfo}>
                <View style={{ flex: 1 }}>
                  <Text style={styles.cardName}>{item.name}</Text>
                  <View style={styles.locationContainer}>
                    <Ionicons name="location" size={14} color={PRIMARY_COLOR} />
                    <Text style={styles.cardLocation}>{item.location}</Text>
                  </View>
                </View>
                <View style={{ alignItems: 'flex-end' }}>
                  <Text style={styles.cardPrice}>{item.price}</Text>
                  <Text style={{ fontSize: 11, color: '#b2bec3' }}> /hari</Text>
                </View>
              </View>
            </TouchableOpacity>
          );
        }}
      />
    </SafeAreaView>
  );
}

function DetailScreen({ route, navigation, favorites, toggleFavorite }) {
  const { destination } = route.params;
  const isFav = favorites.some(fav => fav.id === destination.id);

  return (
    <View style={styles.detailContainer}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.heroContainer}>
          <Image source={{ uri: destination.image }} style={styles.heroImage} />
          
          <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
            <Ionicons name="arrow-back" size={24} color="#2d3436" />
          </TouchableOpacity>

          <TouchableOpacity style={styles.detailFavoriteBtn} onPress={() => toggleFavorite(destination)}>
            <Ionicons name={isFav ? "heart" : "heart-outline"} size={26} color={isFav ? "#ff7675" : "#2d3436"} />
          </TouchableOpacity>
        </View>

        <View style={styles.detailContent}>
          <View style={styles.detailRow}>
            <Text style={styles.detailName}>{destination.name}</Text>
            <Text style={styles.detailPrice}>{destination.price}</Text>
          </View>

          <View style={[styles.locationContainer, { marginBottom: 20 }]}>
            <Ionicons name="location" size={16} color={PRIMARY_COLOR} />
            <Text style={styles.detailLocation}>{destination.location}</Text>
          </View>

          <Text style={styles.sectionTitle}>Tentang Destinasi</Text>
          <Text style={styles.detailDescription}>{destination.description}</Text>
          
          <TouchableOpacity style={styles.bookButton} activeOpacity={0.8}>
            <Text style={styles.bookButtonText}>Pesan Tiket Sekarang</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
}

function SearchScreen({ navigation, favorites, toggleFavorite }) {
  const [searchQuery, setSearchQuery] = useState('');
  
  const filteredDestinations = DESTINATIONS.filter(item => 
    item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    item.location.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.searchHeader}>
        <Text style={styles.headerTitle}>Cari Destinasi</Text>
        <View style={styles.searchBarContainer}>
          <Ionicons name="search" size={20} color="#b2bec3" style={{ marginRight: 10 }} />
          <TextInput 
            style={styles.searchInput}
            placeholder="Cari nama tempat atau lokasi..."
            placeholderTextColor="#b2bec3"
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
        </View>
      </View>

      <FlatList
        data={filteredDestinations}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContainer}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Ionicons name="search-outline" size={50} color="#b2bec3" />
            <Text style={styles.emptyText}>Destinasi tidak ditemukan</Text>
          </View>
        }
        renderItem={({ item }) => {
          const isFav = favorites.some(fav => fav.id === item.id);
          return (
            <TouchableOpacity 
              style={styles.searchCard}
              onPress={() => navigation.navigate('HomeStack', { screen: 'DetailScreen', params: { destination: item } })}
            >
              <Image source={{ uri: item.image }} style={styles.searchCardImage} />
              <View style={{ flex: 1, marginLeft: 12, justifyContent: 'center' }}>
                <Text style={styles.searchCardName}>{item.name}</Text>
                <Text style={styles.searchCardLocation}>{item.location}</Text>
                <Text style={styles.searchCardPrice}>{item.price}<Text style={{ fontSize: 10, fontWeight: 'normal' }}> /hari</Text></Text>
              </View>
              {isFav && <Ionicons name="heart" size={18} color="#ff7675" style={{ marginRight: 8 }} />}
            </TouchableOpacity>
          );
        }}
      />
    </SafeAreaView>
  );
}

function FavoritesScreen({ navigation, favorites }) {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Favorit Saya</Text>
        <Text style={styles.headerSubtitle}>Tempat impian yang ingin kamu kunjungi</Text>
      </View>

      <FlatList
        data={favorites}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContainer}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Ionicons name="heart-dislike-outline" size={50} color="#b2bec3" />
            <Text style={styles.emptyText}>Belum ada tempat favorit yang disimpan</Text>
          </View>
        }
        renderItem={({ item }) => (
          <TouchableOpacity 
            style={styles.searchCard}
            onPress={() => navigation.navigate('HomeStack', { screen: 'DetailScreen', params: { destination: item } })}
          >
            <Image source={{ uri: item.image }} style={styles.searchCardImage} />
            <View style={{ flex: 1, marginLeft: 12, justifyContent: 'center' }}>
              <Text style={styles.searchCardName}>{item.name}</Text>
              <Text style={styles.searchCardLocation}>{item.location}</Text>
              <Text style={styles.searchCardPrice}>{item.price}</Text>
            </View>
            <Ionicons name="chevron-forward" size={20} color="#b2bec3" style={{ marginRight: 8 }} />
          </TouchableOpacity>
        )}
      />
    </SafeAreaView>
  );
}

// ==========================================
// 3. KONFIGURASI NAVIGATOR UTAMA
// ==========================================
const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

function HomeStackNavigator({ favorites, toggleFavorite }) {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="HomeScreen">
        {(props) => <HomeScreen {...props} favorites={favorites} toggleFavorite={toggleFavorite} />}
      </Stack.Screen>
      <Stack.Screen name="DetailScreen">
        {(props) => <DetailScreen {...props} favorites={favorites} toggleFavorite={toggleFavorite} />}
      </Stack.Screen>
    </Stack.Navigator>
  );
}

export default function App() {
  const [favorites, setFavorites] = useState([
    DESTINATIONS[1], 
    DESTINATIONS[2]
  ]);

  const toggleFavorite = (item) => {
    if (favorites.some(fav => fav.id === item.id)) {
      setFavorites(favorites.filter(fav => fav.id !== item.id));
    } else {
      setFavorites([...favorites, item]);
    }
  };

  return (
    <NavigationContainer>
      <Tab.Navigator
        screenOptions={({ route }) => ({
          headerShown: false,
          tabBarActiveTintColor: PRIMARY_COLOR,
          tabBarInactiveTintColor: '#a4b0be',
          tabBarStyle: {
            height: 65,
            paddingBottom: 10,
            paddingTop: 10,
            borderTopWidth: 0,
            backgroundColor: '#ffffff',
            elevation: 10,
            shadowColor: '#000',
            shadowOffset: { width: 0, height: -2 },
            shadowOpacity: 0.05,
            shadowRadius: 10,
          },
          tabBarLabelStyle: {
            fontSize: 12,
            fontWeight: '700',
            marginTop: 2
          },
          tabBarIcon: ({ focused, color, size }) => {
            let iconName;
            if (route.name === 'HomeStack') {
              iconName = focused ? 'home' : 'home-outline';
            } else if (route.name === 'SearchTab') {
              iconName = focused ? 'search' : 'search-outline';
            } else if (route.name === 'FavoritesTab') {
              iconName = focused ? 'heart' : 'heart-outline';
            }
            return <Ionicons name={iconName} size={size + 2} color={color} />;
          },
        })}
      >
        <Tab.Screen 
          name="HomeStack" 
          options={{ title: 'Home' }}
        >
          {() => <HomeStackNavigator favorites={favorites} toggleFavorite={toggleFavorite} />}
        </Tab.Screen>
        
        <Tab.Screen 
          name="SearchTab" 
          options={{ title: 'Cari' }}
        >
          {(props) => <SearchScreen {...props} favorites={favorites} toggleFavorite={toggleFavorite} />}
        </Tab.Screen>
        
        <Tab.Screen 
          name="FavoritesTab" 
          options={{ 
            title: 'Favorit',
            tabBarBadge: favorites.length > 0 ? favorites.length : null,
            tabBarBadgeStyle: { backgroundColor: '#ff7675', color: '#ffffff', fontSize: 11, fontWeight: 'bold' }
          }}
        >
          {(props) => <FavoritesScreen {...props} favorites={favorites} />}
        </Tab.Screen>
      </Tab.Navigator>
    </NavigationContainer>
  );
}

// ==========================================
// 4. STYLESHEET APLIKASI
// ==========================================
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f6fa' },
  header: {
    paddingHorizontal: 24, paddingTop: 24, paddingBottom: 18,
    backgroundColor: '#ffffff', flexDirection: 'row',
    justifyContent: 'space-between', alignItems: 'center',
    borderBottomLeftRadius: 20, borderBottomRightRadius: 20,
    elevation: 2, shadowColor: '#000', shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.03, shadowRadius: 5,
  },
  headerTitle: { fontSize: 26, fontWeight: 'bold', color: '#2f3542', letterSpacing: -0.5 },
  headerSubtitle: { fontSize: 13, color: '#a4b0be', marginTop: 2 },
  avatarContainer: { padding: 2 },
  listContainer: { padding: 20 },
  card: {
    backgroundColor: '#ffffff', borderRadius: 20, marginBottom: 24,
    shadowColor: '#000', shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.06, shadowRadius: 12, elevation: 4,
    overflow: 'hidden', position: 'relative',
  },
  cardImage: { width: '100%', height: 210, backgroundColor: '#f1f2f6' },
  cardFavoriteBtn: {
    position: 'absolute', top: 16, right: 16,
    backgroundColor: 'rgba(0, 0, 0, 0.4)', padding: 10, borderRadius: 25, zIndex: 10,
  },
  cardInfo: { padding: 18, flexDirection: 'row', alignItems: 'center' },
  cardName: { fontSize: 19, fontWeight: 'bold', color: '#2f3542' },
  locationContainer: { flexDirection: 'row', alignItems: 'center', marginTop: 6 },
  cardLocation: { fontSize: 13, color: '#747d8c', marginLeft: 4 },
  cardPrice: { fontSize: 20, fontWeight: 'bold', color: '#00b894' },
  detailContainer: { flex: 1, backgroundColor: '#ffffff' },
  heroContainer: { position: 'relative' },
  heroImage: { width: '100%', height: 380 },
  backButton: {
    position: 'absolute', top: 50, left: 20, backgroundColor: '#ffffff',
    padding: 10, borderRadius: 25, elevation: 5, shadowColor: '#000',
    shadowOpacity: 0.15, shadowRadius: 5,
  },
  detailFavoriteBtn: {
    position: 'absolute', top: 50, right: 20, backgroundColor: '#ffffff',
    padding: 10, borderRadius: 25, elevation: 5, shadowColor: '#000',
    shadowOpacity: 0.15, shadowRadius: 5,
  },
  detailContent: { padding: 24, borderTopLeftRadius: 30, borderTopRightRadius: 30, backgroundColor: '#ffffff', marginTop: -30 },
  detailRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  detailName: { fontSize: 25, fontWeight: 'bold', color: '#2f3542', flex: 1 },
  detailPrice: { fontSize: 26, fontWeight: 'bold', color: '#00b894' },
  detailLocation: { fontSize: 14, color: '#747d8c', marginLeft: 4 },
  sectionTitle: { fontSize: 18, fontWeight: 'bold', color: '#2f3542', marginBottom: 8 },
  detailDescription: { fontSize: 15, color: '#57606f', lineHeight: 25, marginBottom: 35 },
  bookButton: {
    backgroundColor: '#00b894', paddingVertical: 16, borderRadius: 16,
    alignItems: 'center', marginBottom: 20, shadowColor: '#00b894',
    shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.3, shadowRadius: 8, elevation: 5,
  },
  bookButtonText: { color: '#ffffff', fontSize: 16, fontWeight: 'bold' },
  searchHeader: {
    paddingHorizontal: 24, paddingTop: 24, paddingBottom: 18, backgroundColor: '#ffffff',
    borderBottomLeftRadius: 20, borderBottomRightRadius: 20, elevation: 2,
    shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.03, shadowRadius: 5,
  },
  searchBarContainer: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#f1f2f6', paddingHorizontal: 16, height: 48, borderRadius: 14, marginTop: 14 },
  searchInput: { flex: 1, fontSize: 15, color: '#2f3542' },
  searchCard: {
    flexDirection: 'row', backgroundColor: '#ffffff', borderRadius: 16, marginBottom: 14,
    padding: 12, alignItems: 'center', elevation: 2, shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.04, shadowRadius: 6,
  },
  searchCardImage: { width: 85, height: 85, borderRadius: 12 },
  searchCardName: { fontSize: 16, fontWeight: 'bold', color: '#2f3542' },
  searchCardLocation: { fontSize: 12, color: '#747d8c', marginTop: 3 },
  searchCardPrice: { fontSize: 15, fontWeight: 'bold', color: '#00b894', marginTop: 6 },
  emptyContainer: { alignItems: 'center', justifyContent: 'center', marginTop: 60 },
  emptyText: { color: '#b2bec3', marginTop: 12, fontSize: 15 }
});