import React from "react";
import { View, Text, StyleSheet } from "react-native";
import CustomButton from "../../components/CustomButton";

export default function StudentDashboard({ navigation }) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>👨‍🎓 Student Dashboard</Text>
      <CustomButton title="Attendance" onPress={() => navigation.navigate("Attendance")} />
      <CustomButton title="Homework" onPress={() => navigation.navigate("Homework")} />
      <CustomButton title="Exams" onPress={() => navigation.navigate("Exams")} />
      <CustomButton title="Profile" onPress={() => navigation.navigate("Profile")} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center" },
  title: { fontSize: 22, fontWeight: "bold", marginBottom: 20 },
});
