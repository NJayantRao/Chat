import { Link, useRouter } from "expo-router";
import { Text, View, StyleSheet, Pressable } from "react-native";
import { authClient } from "../../../utils/auth-client";
import { useAuthContext } from "@/context/auth-context";

export default function Index() {
  const { data } = authClient.useSession();

  const { signOut } = useAuthContext();

  const pingBackend = async () => {
    const res = await fetch("http://192.168.137.1:5000/ping");

    if (!res.ok) {
      console.error("Failed to Ping Bakend Server...");
    }
    const data = await res.json();
    console.log("Ping Successful...", data);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Hello World</Text>
      <View>
        <Pressable style={styles.button} onPress={signOut}>
          <Text style={styles.buttonText}>Sign Out</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: 16,
    gap: 4,
  },
  title: {
    fontSize: 20,
    marginBottom: 24,
  },
  button: {
    backgroundColor: "#007AFF",
    paddingVertical: 14,
    paddingHorizontal: 24,
    borderRadius: 10,
    elevation: 3,
  },
  buttonText: {
    color: "#ffffff",
    fontSize: 16,
    fontWeight: "600",
    textAlign: "center",
  },
});
