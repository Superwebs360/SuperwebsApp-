import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  FlatList,
  Dimensions,
} from 'react-native';

const { width } = Dimensions.get('window');
const CARD_WIDTH = width - 32; // full width with margin

const owner = {
  name: 'Mr Vivek Mishra',
  position: 'Team Lead',
  qualification: 'M.Tech - Computer Science',
  experience: '8 Years',
  image: 'https://randomuser.me/api/portraits/men/32.jpg',
  contact: 'aarav.k@example.com',
};

const members = [
  {
    id: '1',
    name: 'Sneha Sharma',
    position: 'UI/UX Designer',
    qualification: 'B.Des - Visual Communication',
    experience: '4 Years',
    image: 'https://randomuser.me/api/portraits/women/44.jpg',
  },
  {
    id: '2',
    name: 'Rohan Mehta',
    position: 'Frontend Developer',
    qualification: 'B.Tech - IT',
    experience: '3 Years',
    image: 'https://randomuser.me/api/portraits/men/12.jpg',
  },
  {
    id: '3',
    name: 'Priya Verma',
    position: 'Backend Developer',
    qualification: 'MCA',
    experience: '5 Years',
    image: 'https://randomuser.me/api/portraits/women/28.jpg',
  },
  {
    id: '4',
    name: 'Sneha Sharma',
    position: 'UI/UX Designer',
    qualification: 'B.Des - Visual Communication',
    experience: '4 Years',
    image: 'https://randomuser.me/api/portraits/women/44.jpg',
  },
  {
    id: '5',
    name: 'Rohan Mehta',
    position: 'Frontend Developer',
    qualification: 'B.Tech - IT',
    experience: '3 Years',
    image: 'https://randomuser.me/api/portraits/men/12.jpg',
  },
  {
    id: '6',
    name: 'Priya Verma',
    position: 'Backend Developer',
    qualification: 'MCA',
    experience: '5 Years',
    image: 'https://randomuser.me/api/portraits/women/28.jpg',
  },
];

const TeamShow = () => {
  return (
    <View style={styles.container}>
      {/* Owner Card */}
      <Text style={styles.sectionTitle}>Team Owner</Text>
      <View style={styles.ownerCard}>
        <Image source={{ uri: owner.image }} style={styles.ownerImage} />
        <View style={styles.ownerInfo}>
          <Text style={styles.ownerName}>{owner.name}</Text>
          <Text style={styles.detail}>{owner.position}</Text>
          <Text style={styles.detail}>{owner.qualification}</Text>
          <Text style={styles.detail}>Experience: {owner.experience}</Text>
          <Text style={styles.detail}>Contact: {owner.contact}</Text>
        </View>
      </View>

      {/* Members List */}
      <Text style={styles.sectionTitle}>Team Members</Text>
      <FlatList
        data={members}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.memberCard}>
            <Image source={{ uri: item.image }} style={styles.memberImage} />
            <View style={styles.memberInfo}>
              <Text style={styles.memberName}>{item.name}</Text>
              <Text style={styles.detail}>{item.position}</Text>
              <Text style={styles.detail}>{item.qualification}</Text>
              <Text style={styles.detail}>Experience: {item.experience}</Text>
            </View>
          </View>
        )}
        ItemSeparatorComponent={() => <View style={{ height: 12 }} />}
        contentContainerStyle={{ paddingBottom: 20 }}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
};

export default TeamShow;

const styles = StyleSheet.create({
  container: {
    padding: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1a1a1a',
    marginBottom: 12,
  },
  ownerCard: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 12,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 5,
    elevation: 2,
    marginBottom: 20,
  },
  ownerImage: {
    width: 80,
    height: 80,
    borderRadius: 40,
    marginRight: 12,
    backgroundColor: '#eee',
  },
  ownerInfo: {
    flex: 1,
    justifyContent: 'center',
  },
  ownerName: {
    fontSize: 16,
    fontWeight: '700',
    color: '#222',
    marginBottom: 4,
  },
  memberCard: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 10,
    shadowColor: '#000',
    shadowOpacity: 0.04,
    shadowRadius: 4,
    elevation: 1,
  },
  memberImage: {
    width: 60,
    height: 60,
    borderRadius: 30,
    marginRight: 10,
    backgroundColor: '#ddd',
  },
  memberInfo: {
    flex: 1,
    justifyContent: 'center',
  },
  memberName: {
    fontSize: 15,
    fontWeight: '600',
    color: '#333',
    marginBottom: 2,
  },
  detail: {
    fontSize: 13,
    color: '#555',
  },
});
