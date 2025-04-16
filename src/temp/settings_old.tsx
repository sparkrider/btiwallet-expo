// import * as React from "react";
// import { router } from "expo-router";
// import { ScrollView, StyleSheet } from "react-native";
// import { SafeAreaView } from "react-native-safe-area-context";
// import {
//   FontAwesome,
//   Fontisto,
//   MaterialCommunityIcons,
//   MaterialIcons,
// } from "@expo/vector-icons";
// import ApplicationLayout from "../../components/layouts/ApplicationLayout";
// import DefaultModal from "../../components/modals/default";
// import PreferenceButton from "../../components/settings/PreferenceButton";

// // Contexts & Hooks
// import { useSession } from "../../hooks/useSession";

// export default function SettingsScreen() {
//   const { signOut, removePhrase } = useSession();

//   const [modalVisible, setModalVisible] = React.useState<boolean>(false);
//   const [deleteVisible, setDeleteVisible] = React.useState<boolean>(false);

//   return (
//     <ApplicationLayout>
//       <ScrollView style={styles.container}>
//         <PreferenceButton
//           title="Contacts"
//           leftIcon={<MaterialIcons name="contacts" size={24} color="#04A300" />}
//           onPress={() => router.push("/contacts")}
//         />

//         <PreferenceButton
//           title="Developer Mode"
//           leftIcon={
//             <MaterialIcons name="developer-mode" size={24} color="#04A300" />
//           }
//           onPress={() => router.push("/developer")}
//         />

//         <PreferenceButton
//           title="Backup Phrase"
//           leftIcon={<Fontisto name="user-secret" size={24} color="#04A300" />}
//           onPress={() => router.replace("/backup")}
//         />

//         <PreferenceButton
//           title="About Us"
//           leftIcon={
//             <FontAwesome name="info-circle" size={24} color="#04A300" />
//           }
//           onPress={() => router.push("/abouts")}
//         />

//         <PreferenceButton
//           title="Logout"
//           leftIcon={<FontAwesome name="sign-out" size={24} color="#04A300" />}
//           onPress={(e) => setModalVisible(true)}
//         />

//         <PreferenceButton
//           title="Delete All Wallets"
//           isDanger
//           leftIcon={
//             <MaterialCommunityIcons
//               name="delete-forever"
//               size={24}
//               color="#FFFFFF"
//             />
//           }
//           rightIcon={<></>}
//           onPress={(e) => setDeleteVisible(true)}
//         />
//       </ScrollView>

//       <DefaultModal
//         mode="warning"
//         title="Logout?"
//         message="Exiting this logon session does not affect your keys."
//         visible={modalVisible}
//         onPress={() => {
//           signOut();
//         }}
//         onClose={() => setModalVisible(!modalVisible)}
//       />

//       <DefaultModal
//         mode="danger"
//         title="Delete All?"
//         message="This action will not be possible to restore, please consider carefully before doing it"
//         visible={deleteVisible}
//         onPress={() => {
//           removePhrase();
//           router.push("/welcome");
//         }}
//         onClose={() => setDeleteVisible(!deleteVisible)}
//       />
//     </ApplicationLayout>
//   );
// }

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     padding: 15,
//     backgroundColor: "transparent",
//   },
// });
