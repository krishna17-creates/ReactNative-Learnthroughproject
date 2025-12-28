import { FlatList, StyleSheet, View } from 'react-native';
import React from 'react';
import { PRODUCTS } from '../data/products';
import ProductCard from '../components/ProductCard';
import Header from '../components/Header';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { ProductStackParamList } from '../types';

type ProductsScreenNavProp = StackNavigationProp<ProductStackParamList, 'ProductList'>;

const ProductsScreen = () => {
  const navigation = useNavigation<ProductsScreenNavProp>();

  const handleProductPress = (productId: string) => {
    navigation.navigate('ProductDetail', { productId });
  };

  return (
    <View style={styles.container}>
      <FlatList
        data = {PRODUCTS}
        renderItem={({item})=>(
            <ProductCard product={item} onPress={handleProductPress}/>
        )}
        keyExtractor={(item)=>item.id}
        ListHeaderComponent={
            <Header title='Product Gallery' subtitle='Explore It Live It'/>
        }
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
};

export default ProductsScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  listContent: {
    paddingBottom: 20,
  },
});
