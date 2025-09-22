import React from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import Ionicons from "@expo/vector-icons/Ionicons";
import Feather from "@expo/vector-icons/Feather";

export default function QuickAction() {
  return (
    <View style={styles.wrapper}>
      <Text style={styles.heading}>Quick Actions</Text>

      <View style={styles.container}>
        {/* New Project Button */}
        <TouchableOpacity style={styles.card} onPress={() => alert("New Project Clicked")}>
          <View style={[styles.iconContainer, { backgroundColor: "#D1FAE5" }]}>
            <Feather name="plus" size={22} color="#10B981" />
          </View>
          <Text style={styles.title}>New Project</Text>
        </TouchableOpacity>

        {/* Add Member Button */}
        <TouchableOpacity style={styles.card} onPress={() => alert("Add Member Clicked")}>
          <View style={[styles.iconContainer, { backgroundColor: "#DBEAFE" }]}>
            <Ionicons name="person-add" size={22} color="#3B82F6" />
          </View>
          <Text style={styles.title}>Add Member</Text>
        </TouchableOpacity>

        {/* Reports Button */}
        <TouchableOpacity style={styles.card} onPress={() => alert("Reports Clicked")}>
          <View style={[styles.iconContainer, { backgroundColor: "#D1FAE5" }]}>
            <Feather name="bar-chart-2" size={22} color="#10B981" />
          </View>
          <Text style={styles.title}>Reports</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    marginTop: 20,
    paddingHorizontal: 15,
  },
  heading: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#111827",
    marginBottom: 12,
  },
  container: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  card: {
    flex: 1,
    backgroundColor: "white",
    borderRadius: 12,
    paddingVertical: 20,
    marginHorizontal: 5,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
    elevation: 2,
  },
  iconContainer: {
    width: 50,
    height: 50,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 8,
  },
  title: {
    fontSize: 13,
    color: "#374151",
    fontWeight: "500",
  },
});
