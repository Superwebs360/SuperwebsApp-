import React from 'react';
import { FlatList, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

// Components
import TeamShow from '@/components/Team/TeamShow';

// Dummy data to drive the FlatList (can be anything)
const dummyData = [{ id: 'dummy' }];

export default function teams() {
  return (
    <View style={styles.safeArea}>
     
      <FlatList
        data={dummyData}
        keyExtractor={(item) => item.id}
        renderItem={null} // No list items here — all UI is in the header
        ListHeaderComponent={
          <>
           <TeamShow/>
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
    marginTop:20,
    paddingBottom: 20,
  },
});
