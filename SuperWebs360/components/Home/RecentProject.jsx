import React from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import Feather from '@expo/vector-icons/Feather';
import { ProgressBar } from 'react-native-paper';

const projects = [
  {
    id: '1',
    title: 'Mobile App Redesign',
    team: 'Design Team',
    time: '3 days ago',
    icon: <Ionicons name="briefcase" size={20} color="#10B981" />,
    progress: 0.75,
    progressColor: '#10B981',
  },
  {
    id: '2',
    title: 'API Development',
    team: 'Backend Team',
    time: '1 week ago',
    icon: <Feather name="code" size={20} color="#3B82F6" />,
    progress: 0.45,
    progressColor: '#3B82F6',
  },
  {
    id: '3',
    title: 'Product Launch',
    team: 'Marketing Team',
    time: '2 days ago',
    icon: <Ionicons name="rocket-outline" size={20} color="#10B981" />,
    progress: 0.9,
    progressColor: '#10B981',
  },
];

export default function RecentProject() {
  const renderItem = ({ item }) => (
    <View style={styles.card}>
      <View style={styles.iconContainer}>{item.icon}</View>
      <View style={styles.info}>
        <View style={styles.titleRow}>
          <Text style={styles.projectTitle}>{item.title}</Text>
          <Text style={[styles.percentText, { color: item.progressColor }]}>
            {Math.round(item.progress * 100)}%
          </Text>
        </View>
        <Text style={styles.subtitle}>
          {item.team} • {item.time}
        </Text>
        <ProgressBar
          progress={item.progress}
          color={item.progressColor}
          style={styles.progressBar}
        />
      </View>
    </View>
  );

  return (
    <View style={styles.wrapper}>
      <View style={styles.header}>
        <Text style={styles.heading}>Recent Projects</Text>
        <TouchableOpacity>
          <Text style={styles.viewAll}>View All</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={projects}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        scrollEnabled={false}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    paddingHorizontal: 16,
    marginTop: 20,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  heading: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#111827',
  },
  viewAll: {
    fontSize: 13,
    color: '#3B82F6',
    fontWeight: '500',
  },
  card: {
    flexDirection: 'row',
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 12,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
    elevation: 2,
  },
  iconContainer: {
    width: 38,
    height: 38,
    borderRadius: 10,
    backgroundColor: '#F3F4F6',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  info: {
    flex: 1,
  },
  titleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  projectTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#111827',
  },
  subtitle: {
    fontSize: 12,
    color: '#6B7280',
    marginVertical: 2,
  },
  progressBar: {
    height: 6,
    borderRadius: 4,
    backgroundColor: '#E5E7EB',
    marginTop: 4,
  },
  percentText: {
    fontSize: 13,
    fontWeight: '500',
  },
});
