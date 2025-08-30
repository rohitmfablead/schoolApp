import React from "react";
import { View, Text, StyleSheet } from "react-native";
import CustomButton from "../../components/CustomButton";

export default function TeacherDashboard({ navigation }) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>👩‍🏫 Teacher Dashboard</Text>
      <CustomButton title="Mark Attendance" onPress={() => {}} />
      <CustomButton title="Assign Homework" onPress={() => {}} />
      <CustomButton title="Upload Exams" onPress={() => {}} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center" },
  title: { fontSize: 22, fontWeight: "bold", marginBottom: 20 },
});
