// import React from "react";
// import { createNativeStackNavigator } from "@react-navigation/native-stack";
// import LoginScreen from "../screens/LoginScreen";
// import StudentDashboard from "../screens/roles/StudentDashboard";
// import TeacherDashboard from "../screens/roles/TeacherDashboard";
// import ParentDashboard from "../screens/roles/ParentDashboard";
// import AdminDashboard from "../screens/roles/AdminDashboard";
// import { useAuth } from "../context/AuthContext";

// const Stack = createNativeStackNavigator();

// export default function AppNavigator() {
//   const { role } = useAuth();

//   return (
//     <Stack.Navigator>
//       {!role ? (
//         <Stack.Screen
//           name="Login"
//           component={LoginScreen}
//           options={{ headerShown: false }}
//         />
//       ) : (
//         <Stack.Screen
//           name="Dashboard"
//           component={
//             role === "student"
//               ? StudentDashboard
//               : role === "teacher"
//               ? TeacherDashboard
//               : role === "parent"
//               ? ParentDashboard
//               : AdminDashboard
//           }
//           options={{ headerShown: false }}
//         />
//       )}
//     </Stack.Navigator>
//   );
// }
