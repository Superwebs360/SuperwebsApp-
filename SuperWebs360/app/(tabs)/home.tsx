import React from 'react';
import { FlatList, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

// Components
import Header from '@/components/Home/Header';
import ActiveProject from '@/components/Home/ActiveProject';
import QuickAction from '@/components/Home/QuickAction';
import RecentProject from '@/components/Home/RecentProject';
import ActiveTeam from '@/components/Home/ActiveTeam';

// Dummy data to drive the FlatList (can be anything)
const dummyData = [{ id: 'dummy' }];

export default function Home() {
  return (
    <View style={styles.safeArea}>
     
      <FlatList
        data={dummyData}
        keyExtractor={(item) => item.id}
        renderItem={null} // No list items here — all UI is in the header
        ListHeaderComponent={
          <>
            <Header />
            <ActiveProject />
            <QuickAction />
            <RecentProject />
            <ActiveTeam />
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
