// import * as React from "react";
// import * as Updates from "expo-updates";
// import { Image, StyleSheet, ScrollView } from "react-native";
// import { Text, View } from "../../components/Themed";
// import { expo } from "../../../app.json";
// import PreferenceButton from "../../components/settings/PreferenceButton";
// import { MaterialIcons } from "@expo/vector-icons";
// import { useConfig } from "@/hooks/useConfig";

// export default function SettingsAboutUsScreen() {
//   const { colorScheme } = useConfig();

//   const [isUpdating, setIsUpdating] = React.useState(false);

//   async function onFetchUpdateAsync() {
//     try {
//       const update = await Updates.checkForUpdateAsync();

//       if (update.isAvailable) {
//         setIsUpdating(true);
//         const { isNew } = await Updates.fetchUpdateAsync();
//         await Updates.reloadAsync();
//         setIsUpdating(false);

//         if (isNew) {
//           alert("A new version updated");
//         } else {
//           alert("No available updates");
//         }
//       }
//     } catch (error) {
//       alert(error);
//       setIsUpdating(false);
//     }
//   }

//   return (
//     <View style={styles.container}>
//       <ScrollView
//         style={{
//           padding: 15,
//           backgroundColor: "transparent",
//         }}
//       >
//         <View style={styles.appInformation}>
//           <View style={styles.appLogo}>
//             <Image
//               style={{ width: 72, height: 72 }}
//               source={
//                 colorScheme === "dark"
//                   ? require("../../../assets/images/logo-dark.png")
//                   : require("../../../assets/images/logo.png")
//               }
//             />
//           </View>
//           <View style={styles.appTitle}>
//             <Text style={styles.appName}>{expo.name}</Text>
//             <Text style={styles.appVersion}>{expo.version}</Text>
//           </View>
//         </View>

//         <PreferenceButton
//           title={!isUpdating ? "Check for update" : "Updating..."}
//           onPress={onFetchUpdateAsync}
//           leftIcon={<MaterialIcons name="update" size={24} color="#04A300" />}
//           rightIcon={<></>}
//         />
//       </ScrollView>
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//   },
//   appInformation: {
//     // backgroundColor: "#FFFFFF",
//     flexDirection: "row",
//     borderRadius: 15,
//   },
//   appLogo: {
//     height: 72,
//     width: 72,
//     backgroundColor: "transparent",
//     justifyContent: "center",
//   },
//   appTitle: {
//     backgroundColor: "transparent",
//     justifyContent: "center",
//   },
//   appName: {
//     fontSize: 20,
//     fontWeight: "bold",
//   },
//   appVersion: {
//     fontSize: 18,
//   },
// });
