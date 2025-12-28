import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import React from 'react';
import { Product } from '../types';

type ProductCardProps = {
  product: Product;
  onPress: (productId: string) => void;
};

const ProductCard = ({ product, onPress }: ProductCardProps) => {
  return (
    <TouchableOpacity
      style={styles.card}
      onPress={() => onPress(product.id)}
      activeOpacity={0.7}>
      <Image source={{ uri: product.image }} style={styles.image} />
      <View style={styles.content}>
        <Text style={[styles.name, styles.bold]} numberOfLines={2}>
          {product.name}
        </Text>
        <Text style={styles.price}>Rs{product.price.toFixed(2)}</Text>
      </View>
    </TouchableOpacity>
  );
};

export default ProductCard;

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    borderRadius: 8,
    marginHorizontal: 12,
    marginVertical: 8,
    borderWidth: 1,
    borderColor: '#eee',
    overflow: 'hidden',
  },
  image: {
    width: '100%',
    height: 200,
    backgroundColor: '#f0f0f0',
  },
  content: {
    padding: 12,
  },
  name: {
    fontSize: 16,
    color: '#222',
    marginBottom: 6,
  },
  bold: {
    fontWeight: '700',
  },
  price: {
    fontSize: 16,
    color: '#444',
  },
});
