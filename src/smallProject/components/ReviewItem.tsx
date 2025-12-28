import { StyleSheet, Text, View } from 'react-native';
import React from 'react';
import { Review } from '../types';

type ReviewItemProps = {
  review: Review;
};

const ReviewItem = ({ review }: ReviewItemProps) => {
  // Minimal display: show numeric rating, remove star icons

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View>
          <Text style={styles.author}>{review.author}</Text>
          <Text style={styles.date}>{new Date(review.date).toLocaleDateString()}</Text>
        </View>
        <Text style={styles.rating}>Rating: {review.rating}</Text>
      </View>
      <Text style={styles.comment}>{review.comment}</Text>
    </View>
  );
};

export default ReviewItem;

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#f9f9f9',
    padding: 12,
    borderRadius: 8,
    marginBottom: 10,
    borderLeftWidth: 3,
    borderLeftColor: '#3498db',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  author: {
    fontSize: 15,
    fontWeight: '700',
    color: '#333',
  },
  date: {
    fontSize: 12,
    color: '#999',
    marginTop: 2,
  },
  rating: {
    fontSize: 14,
    color: '#333',
  },
  comment: {
    fontSize: 14,
    color: '#555',
    lineHeight: 20,
  },
});
