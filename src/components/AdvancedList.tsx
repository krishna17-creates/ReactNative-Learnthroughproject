import React, { useState, useEffect } from 'react';
import {
  FlatList,
  View,
  Text,
  StyleSheet,
  ActivityIndicator,
  RefreshControl,
} from 'react-native';

const INITIAL_DATA = Array.from({ length: 20 }, (_, i) => ({
  id: i,
  title: `Item ${i}`,
}));

const AdvancedList = () => {
  const [data, setData] = useState(INITIAL_DATA);


  const [refreshing, setRefreshing] = useState(false);

 
  const [loadingMore, setLoadingMore] = useState(false);

  const handleRefresh = () => {
    setRefreshing(true);
    setTimeout(() => {
      setData(
        Array.from({ length: 20 }, (_, i) => ({
          id: i,
          title: `Refreshed Item ${i}`,
        })),
      );
      setRefreshing(false);
    }, 1500);
  };

  const handleLoadMore = () => {
    if (loadingMore) return;

    setLoadingMore(true);

    setTimeout(() => {
      const currentLength = data.length;
      const newItems = Array.from({ length: 10 }, (_, i) => ({
        id: currentLength + i,
        title: `New Item ${currentLength + i}`,
      }));

      setData([...data, ...newItems]);
      setLoadingMore(false);
    }, 1500);
  };

  // Helper: Renders a spinner at the bottom while loading more
  const renderFooter = () => {
    if (!loadingMore) return null;
    return (
      <View style={{ padding: 20 }}>
        <ActivityIndicator size="large" color="#0000ff" />
      </View>
    );
  };

  return (
    <FlatList
      data={data}
      keyExtractor={item => item.id.toString()}
      renderItem={({ item }) => (
        <View style={styles.item}>
          <Text style={styles.text}>{item.title}</Text>
        </View>
      )}

      refreshControl={
        <RefreshControl refreshing={refreshing} onRefresh={handleRefresh} /> // pull over
      }
      onEndReached={handleLoadMore}
      onEndReachedThreshold={0.5} 
 
      ListFooterComponent={renderFooter}
    />
  );
};

const styles = StyleSheet.create({
  item: { padding: 20,
     borderBottomWidth: 1,
      borderColor: '#eee' },
  text: {
    fontSize: 16,
  },
});

export default AdvancedList;
