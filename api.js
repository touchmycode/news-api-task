import React, { useEffect, useState } from 'react';
import { StyleSheet, Text, View, FlatList, Image, ActivityIndicator } from 'react-native';
import axios from 'axios';

const App = () => {
  const [news, setNews] = useState([]);
  const [loading, setLoading] = useState(true);

  // Replace 'YOUR_API_KEY' with a real key from newsapi.org
  const API_URL = 'https://newsapi.org/v2/top-headlines?country=us&apiKey=1feb9ccaed0447a49b2ee6aaab3ca288';

  useEffect(() => {
    fetchNews();
  }, []);

  const fetchNews = async () => {
    try {
      const response = await axios.get(API_URL);
      setNews(response.data.articles);
      setLoading(false);
    } catch (error) {
      console.error("Error fetching news:", error);
      setLoading(false);
    }
  };

  const renderItem = ({ item }) => (
    <View style={styles.card}>
      {item.urlToImage && (
        <Image source={{ uri: item.urlToImage }} style={styles.image} />
      )}
      <Text style={styles.title}>{item.title}</Text>
    </View>
  );

  if (loading) {
    return <ActivityIndicator size="large" style={{ flex: 1 }} />;
  }

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Latest News</Text>
      <FlatList
        data={news}
        keyExtractor={(item, index) => index.toString()}
        renderItem={renderItem}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, paddingTop: 50, backgroundColor: '#f5f5f5' },
  header: { fontSize: 24, fontWeight: 'bold', textAlign: 'center', marginBottom: 20 },
  card: { backgroundColor: '#fff', margin: 10, borderRadius: 8, overflow: 'hidden', elevation: 3 },
  image: { width: '100%', height: 200 },
  title: { fontSize: 16, padding: 10, fontWeight: '600' }
});

export default App;