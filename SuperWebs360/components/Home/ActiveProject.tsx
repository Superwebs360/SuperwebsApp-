import { View, Text, StyleSheet } from "react-native";
import React from "react";
import Ionicons from "@expo/vector-icons/Ionicons";
import Feather from "@expo/vector-icons/Feather";

// 🔹 Reusable Card Component

// 🔹 Main Component
export default function ActiveProject() {
    // 👇 Data array banaya
    const statsData = [
        {
            id: 1,
            title: "Active Projects",
            value: "24",
            bgColor: "#D1FAE5",
            icon: <Feather name="folder" size={22} color="#10B981" />,
        },
        {
            id: 2,
            title: "Team Members",
            value: "156",
            bgColor: "#DBEAFE",
            icon: <Ionicons name="people" size={22} color="#3B82F6" />,
        },
    ];

    return (
        <View style={styles.container}>
            <View style={styles.card}>
               
                <View style={styles.textCon}>
                      <Text style={styles.title}>Active Projects</Text>
                        <Text style={styles.value}>24</Text>
                </View>
                 <View style={[styles.iconContainer, { backgroundColor: '#D1FAE5' }]}>
                    <Feather name="folder" size={22} color="#10B981" />
                </View>
                
            </View>

             <View style={styles.card}>
                
                <View style={styles.textCon}>
                       <Text style={styles.title}>Team Members</Text>
                        <Text style={styles.value}>12</Text>

                </View>
                <View style={[styles.iconContainer, { backgroundColor: '#DBEAFE' }]}>
                    <Ionicons name="people" size={22} color="#3B82F6" />
                </View>
                
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flexDirection: "row",
        justifyContent: "space-between",
        paddingHorizontal: 15,
        marginTop: 20,
    },
    card: {
        flex: 1,
        flexDirection:"row",
        backgroundColor: "white",
        borderRadius: 12,
        padding: 15,
        marginHorizontal: 5,
        shadowColor: "#000",
        shadowOpacity: 0.05,
        shadowOffset: { width: 0, height: 2 },
        shadowRadius: 4,
        elevation: 2,
    },
    iconContainer: {
        width: 40,
        height: 40,
        borderRadius: 10,
        alignItems: "center",
        justifyContent: "center",
        marginBottom: 8,
    },
    textCon:{
        flex:1,
        flexDirection:'column',
       
    },
    title: {
        fontSize: 15,
        color: "#6B7280",
    },
    value: {
        fontSize: 20,
        fontWeight: "bold",
        color: "#111827",
        marginTop: 2,
    },
});
