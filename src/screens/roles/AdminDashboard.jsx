import React from "react";
import { View, Text, StyleSheet } from "react-native";
import CustomButton from "../../components/CustomButton";

export default function AdminDashboard({ navigation }) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>🛠 Admin Dashboard</Text>
      <CustomButton title="Manage Students" onPress={() => {}} />
      <CustomButton title="Manage Teachers" onPress={() => {}} />
      <CustomButton title="School Reports" onPress={() => {}} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center" },
  title: { fontSize: 22, fontWeight: "bold", marginBottom: 20 },
});
