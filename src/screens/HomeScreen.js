import React, { useEffect, useState } from 'react';
import { View, Text, ScrollView, ImageBackground, TouchableOpacity, StyleSheet, Dimensions } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useTheme } from '@react-navigation/native';
import { api } from '../services/api';
import Carousel from '../components/Carousel';

const { width, height } = Dimensions.get('window');

export default function HomeScreen({ navigation }) {
  const { colors } = useTheme();
  const [trending, setTrending] = useState([]);
  const [popular, setPopular] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      const trendingRes = await api.get(`/trending/movie/day?api_key=8a7215c3d92f1bbb9a59da25d5c88763`);
      const popularRes = await api.get(`/movie/popular?api_key=8a7215c3d92f1bbb9a59da25d5c88763`);
      setTrending(trendingRes.data.results);
      setPopular(popularRes.data.results);
    };
    fetchData();
  }, []);

  const heroMovie = trending[0];

  return (
    <ScrollView style={[styles.container, { backgroundColor: colors.background }]}>
      {/* HERO SECTION */}
      {heroMovie && (
        <View style={styles.heroContainer}>
          <ImageBackground 
            source={{ uri: `https://image.tmdb.org/t/p/original${heroMovie.poster_path}` }}
            style={styles.heroImage}
          >
            <LinearGradient
              colors={['transparent', 'rgba(0,0,0,0.8)', colors.background]}
              style={styles.gradient}
            />
            
            {/* Category Chips */}
            <View style={styles.chipRow}>
               {['All', 'Romance', 'Sport', 'Kids'].map((cat, i) => (
                 <View key={cat} style={[styles.chip, i === 0 && styles.activeChip]}>
                   <Text style={{ color: i === 0 ? '#000' : '#FFF' }}>{cat}</Text>
                 </View>
               ))}
            </View>

            <View style={styles.heroButtons}>
              <TouchableOpacity style={styles.wishlistBtn}>
                <Text style={styles.btnTextWhite}>+ Wishlist</Text>
              </TouchableOpacity>
              <TouchableOpacity 
                style={[styles.detailsBtn, { backgroundColor: colors.primary }]}
                onPress={() => navigation.navigate('Details', { movie: heroMovie })}
              >
                <Text style={styles.btnTextBlack}>Details</Text>
              </TouchableOpacity>
            </View>
          </ImageBackground>
        </View>
      )}
      
      <Section title="Marvel Studios" data={trending} navigation={navigation} />
      <Section title="Best movies" data={popular} navigation={navigation} />
      
      <View style={styles.promoCard}>
         <ImageBackground source={{uri: 'https://img.freepik.com/free-vector/black-friday-sale-banner-with-limited-time-offer_1017-28051.jpg'}} style={styles.promoImg} />
      </View>
    </ScrollView>
  );
}

const Section = ({ title, data, navigation }) => (
  <View style={styles.section}>
    <View style={styles.sectionHeader}>
      <Text style={styles.sectionTitle}>{title}</Text>
      <Text style={styles.seeMore}>See more</Text>
    </View>
    <Carousel data={data} onPress={(movie) => navigation.navigate('Details', { movie })} />
  </View>
);

const styles = StyleSheet.create({
  container: { flex: 1 },
  heroContainer: { height: height * 0.6 },
  heroImage: { width: '100%', height: '100%', justifyContent: 'flex-end' },
  gradient: { ...StyleSheet.absoluteFillObject },
  chipRow: { flexDirection: 'row', position: 'absolute', top: 50, paddingHorizontal: 20 },
  chip: { paddingHorizontal: 15, paddingVertical: 6, borderRadius: 20, backgroundColor: 'rgba(255,255,255,0.2)', marginRight: 10 },
  activeChip: { backgroundColor: '#FFF' },
  heroButtons: { flexDirection: 'row', justifyContent: 'space-evenly', marginBottom: 30 },
  wishlistBtn: { backgroundColor: '#262626', paddingVertical: 12, paddingHorizontal: 35, borderRadius: 8 },
  detailsBtn: { paddingVertical: 12, paddingHorizontal: 45, borderRadius: 8 },
  btnTextWhite: { color: '#FFF', fontWeight: 'bold' },
  btnTextBlack: { color: '#000', fontWeight: 'bold' },
  section: { marginVertical: 15, paddingLeft: 15 },
  sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', paddingRight: 15, marginBottom: 10 },
  sectionTitle: { color: '#FFF', fontSize: 18, fontWeight: 'bold' },
  seeMore: { color: '#E9C46A' },
  promoCard: { margin: 15, height: 150, borderRadius: 15, overflow: 'hidden' },
  promoImg: { width: '100%', height: '100%' }
});