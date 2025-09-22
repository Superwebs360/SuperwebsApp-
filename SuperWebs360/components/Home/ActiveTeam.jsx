// TeamActivity.js
import React from 'react';
import { View, Text, Image, StyleSheet, FlatList } from 'react-native';


const activities = [
  {
    id: '1',
    name: 'Emma Wilson',
    action: 'completed task in Mobile App',
    time: '2 hours ago',
    avatar: 'https://img.freepik.com/premium-photo/polarid-photo-random-guy-from-80s_923209-7337.jpg?w=2000', // Replace with actual image
  },
  {
    id: '2',
    name: 'John Smith',
    action: 'added new milestone',
    time: '4 hours ago',
    avatar: 'https://tse4.mm.bing.net/th/id/OIP.eqWZZ_heeTqdWYRJlTNhKAHaHa?rs=1&pid=ImgDetMain&o=7&rm=3',
  },
  {
    id: '3',
    name: 'Lisa Chen',
    action: 'uploaded design files',
    time: '6 hours ago',
    avatar: 'https://imagedelivery.net/LBWXYQ-XnKSYxbZ-NuYGqQ/9d2687e4-7778-422a-e902-03d95d7c8e00/avatarhd',
  },
   {
    id: '4',
    name: 'Emma Wilson',
    action: 'completed task in Mobile App',
    time: '2 hours ago',
    avatar: 'https://img.freepik.com/premium-photo/polarid-photo-random-guy-from-80s_923209-7337.jpg?w=2000', // Replace with actual image
  },
  {
    id: '5',
    name: 'John Smith',
    action: 'added new milestone',
    time: '4 hours ago',
    avatar: 'https://tse4.mm.bing.net/th/id/OIP.eqWZZ_heeTqdWYRJlTNhKAHaHa?rs=1&pid=ImgDetMain&o=7&rm=3',
  },
  {
    id: '6',
    name: 'Lisa Chen',
    action: 'uploaded design files',
    time: '6 hours ago',
    avatar: 'https://imagedelivery.net/LBWXYQ-XnKSYxbZ-NuYGqQ/9d2687e4-7778-422a-e902-03d95d7c8e00/avatarhd',
  },
];

const ActiveTeam = () => {
  return (
    <View style={styles.card}>
      <Text style={styles.title}>Team Activity</Text>
      <FlatList
        data={activities}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.activityItem}>
            <Image source={{ uri: item.avatar }} style={styles.avatar} />
            <View style={styles.textContainer}>
              <Text style={styles.description}>
                <Text style={styles.name}>{item.name}</Text> {item.action}
              </Text>
              <Text style={styles.time}>{item.time}</Text>
            </View>
          </View>
        )}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 5,
    elevation: 2,
    margin: 16,
  },
  title: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 12,
    color: '#1a1a1a',
  },
  activityItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    marginRight: 12,
  },
  textContainer: {
    flex: 1,
  },
  description: {
    fontSize: 14,
    color: '#333',
  },
  name: {
    fontWeight: '600',
    color: '#000',
  },
  time: {
    fontSize: 12,
    color: '#888',
    marginTop: 2,
  },
});

export default ActiveTeam;
