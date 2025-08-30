// import React, { useState } from "react";
// import { View, Text, StyleSheet, Picker } from "react-native";
// import CustomButton from "../components/CustomButton";
// import { useAuth } from "../context/AuthContext";

// export default function LoginScreen({ navigation }) {
//   const { setRole } = useAuth();
//   const [selectedRole, setSelectedRole] = useState("student");

//   const handleLogin = () => {
//     setRole(selectedRole);
//     navigation.replace("Dashboard");
//   };

//   return (
//     <View style={styles.container}>
//       <Text style={styles.title}>🎓 School Mobile App</Text>
//       <Text style={{ marginBottom: 10 }}>Select Role:</Text>

//       <Picker
//         selectedValue={selectedRole}
//         style={styles.picker}
//         onValueChange={(itemValue) => setSelectedRole(itemValue)}
//       >
//         <Picker.Item label="Student" value="student" />
//         <Picker.Item label="Teacher" value="teacher" />
//         <Picker.Item label="Parent" value="parent" />
//         <Picker.Item label="Admin" value="admin" />
//       </Picker>

//       <CustomButton title="Login" onPress={handleLogin} />
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   container: { flex: 1, justifyContent: "center", alignItems: "center" },
//   title: { fontSize: 22, fontWeight: "bold", marginBottom: 20 },
//   picker: { height: 50, width: 200, marginBottom: 20 },
// });
