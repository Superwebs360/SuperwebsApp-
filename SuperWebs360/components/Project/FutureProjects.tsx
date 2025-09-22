import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  Image,
  Dimensions,
} from 'react-native';

const screenWidth = Dimensions.get('window').width;
const CARD_WIDTH = screenWidth *0.85; // 75% of screen width
const placeholderImage = 'https://via.placeholder.com/150';

const futureProjects = [
  {
    id: '1',
    title: 'AI Integration Platform',
    dueDate: 'Oct 15, 2025',
    teamSize: 6,
    image: 'https://blog.hubspot.com/hs-fs/hubfs/pixelgrade-homepage.png?width=1440&name=pixelgrade-homepage.png',
  },
  {
    id: '2',
    title: 'Web 3.0 Migration',
    dueDate: 'Nov 01, 2025',
    teamSize: 4,
    image: 'https://blog.hubspot.com/hs-fs/hubfs/pixelgrade-homepage.png?width=1440&name=pixelgrade-homepage.png',
  },
  {
    id: '3',
    title: 'Customer Portal V2',
    dueDate: 'Dec 10, 2025',
    teamSize: 5,
    image: 'https://blog.hubspot.com/hs-fs/hubfs/pixelgrade-homepage.png?width=1440&name=pixelgrade-homepage.png',
  },
];

const FutureProjects = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Future Projects</Text>

      <FlatList
        horizontal
        data={futureProjects}
        keyExtractor={(item) => item.id}
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{ paddingHorizontal: 16 }}
        ItemSeparatorComponent={() => <View style={{ width: 12 }} />}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Image
              source={{ uri: item.image || placeholderImage }}
              style={styles.image}
            />
            <View style={styles.cardBody}>
              <Text style={styles.title} numberOfLines={2}>
                {item.title}
              </Text>
              <Text style={styles.detail}>Due: {item.dueDate}</Text>
              <Text style={styles.detail}>Team: {item.teamSize} members</Text>
            </View>
          </View>
        )}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginTop:10,
   
   
  },
  heading: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1a1a1a',
    marginHorizontal: 16,
    marginBottom: 12,
  },
  card: {
    width: CARD_WIDTH,
    height: 180,
    backgroundColor: '#fff',
    borderRadius: 12,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
    marginHorizontal:2
  },
  image: {
    width: '100%',
    height: 100,
    backgroundColor: '#eee',
    resizeMode: 'cover',
  },
  cardBody: {
    padding: 12,
    flex: 1,
    justifyContent: 'space-between',
  },
  title: {
    fontSize: 15,
    fontWeight: '600',
    color: '#333',
    marginBottom: 4,
  },
  detail: {
    fontSize: 13,
    color: '#555',
  },
});

export default FutureProjects;
