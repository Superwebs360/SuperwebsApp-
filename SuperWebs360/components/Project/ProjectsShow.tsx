import React from 'react';
import { View, Text, StyleSheet, FlatList, Image, Dimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

// Get device width to calculate square size
const { width } = Dimensions.get('window');
const CARD_MARGIN = 12;
const CARD_WIDTH = (width - CARD_MARGIN * 3) / 2; // 2 columns with margin

const placeholderImage = 'https://via.placeholder.com/150';

const projects = [
  {
    id: '1',
    title: 'Mobile App Redesign',
    client: 'Tech Corp',
    teamSize: 5,
    status: 'In Progress',
    image: 'https://colorlib.com/wp/wp-content/uploads/sites/2/personalportfolio-free-template.jpg',
  },
  {
    id: '2',
    title: 'Dashboard Analytics',
    client: 'DataSmart',
    teamSize: 3,
    status: 'Completed',
    image: 'https://colorlib.com/wp/wp-content/uploads/sites/2/personalportfolio-free-template.jpg',
  },
  {
    id: '3',
    title: 'E-commerce Website',
    client: 'ShopEase',
    teamSize: 4,
    status: 'In Review',
    image: 'https://colorlib.com/wp/wp-content/uploads/sites/2/personalportfolio-free-template.jpg',
  },
  {
    id: '4',
    title: 'Marketing Portal',
    client: 'Brandify',
    teamSize: 2,
    status: 'In Progress',
    image: 'https://colorlib.com/wp/wp-content/uploads/sites/2/personalportfolio-free-template.jpg',
  },
];

const ProjectsShow = () => {
  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <Text style={styles.title}>Company Projects</Text>

        <FlatList
          data={projects}
          numColumns={2}
          columnWrapperStyle={styles.row}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <View style={styles.card}>
              <Image
                source={{ uri: item.image || placeholderImage }}
                style={styles.image}
              />
              <View style={styles.info}>
                <Text style={styles.projectTitle} numberOfLines={2}>{item.title}</Text>
                <Text style={[styles.status, getStatusStyle(item.status)]}>
                  {item.status || 'Unknown'}
                </Text>
              </View>
            </View>
          )}
          showsVerticalScrollIndicator={false}
        />
      </View>
    </SafeAreaView>
  );
};

const getStatusStyle = (status:string) => {
  switch (status) {
    case 'Completed':
      return { color: '#28a745' };
    case 'In Progress':
      return { color: '#007bff' };
    case 'In Review':
      return { color: '#ffc107' };
    default:
      return { color: '#6c757d' };
  }
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F9F9F9',
  },
  container: {
    flex: 1,
    padding: CARD_MARGIN,
  },
  title: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 16,
    color: '#1a1a1a',
  },
  row: {
    justifyContent: 'space-between',
    marginBottom: CARD_MARGIN,
  },
  card: {
    width: CARD_WIDTH,
    height: CARD_WIDTH, // Make it square
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 10,
    justifyContent: 'space-between',
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 5,
    elevation: 2,
  },
  image: {
    width: '100%',
    height: '60%',
    borderRadius: 8,
    resizeMode: 'cover',
    backgroundColor: '#eee',
  },
  info: {
    marginTop: 8,
  },
  projectTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
  },
  status: {
    fontSize: 12,
    fontWeight: '500',
    marginTop: 4,
  },
});

export default ProjectsShow;
