import React from 'react';
import { FlatList, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

// Components


import ProjectsShow from '@/components/Project/ProjectsShow';
import FutureProjects from '@/components/Project/FutureProjects';

// Dummy data to drive the FlatList (can be anything)
const dummyData = [{ id: 'dummy' }];

export default function Projects() {
  return (
    <View style={styles.safeArea}>
     
      <FlatList
        data={dummyData}
        keyExtractor={(item) => item.id}
        renderItem={null} // No list items here — all UI is in the header
        ListHeaderComponent={
          <>
           <ProjectsShow/>
           <FutureProjects/>
          </>
        }
        contentContainerStyle={styles.container}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F9F9F9',
  },
  container: {
    paddingBottom: 20,
  },
});
