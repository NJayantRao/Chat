import React, { useState } from "react";
import {
  View,
  Text,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  TextInput,
  Pressable,
  StyleSheet,
  ActivityIndicator,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { Colors } from "../../../constants/colors";
import { useRouter } from "expo-router";
import { useAuthContext } from "@/context/auth-context";

const SignInScreen = () => {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [showPassword, setShowPassword] = useState(false);

  const { signUp } = useAuthContext();
  const handleSignUp = async () => {
    try {
      setIsLoading(true);
      if (!name || !email || !password) {
        setError("All fields are required!");
        return;
      }

      const errorMessage = await signUp(name, email, password);
      if (errorMessage) {
        setError(errorMessage);
        return;
      }

      router.push("/sign-in");
    } catch (error: any) {
      setError(error?.message ?? "Failed to Sign Up. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
      >
        <ScrollView
          contentContainerStyle={styles.content}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.logoContainer}>
            <View style={styles.logo}>
              <Ionicons
                name="chatbubbles-outline"
                size={52}
                color={Colors.primary}
              />
            </View>

            <Text style={styles.heading}>Create Account</Text>

            <Text style={styles.subHeading}>Sign Up to start Chatting</Text>
          </View>

          {/* Error */}
          {error && (
            <View style={styles.errorContainer}>
              <Text style={styles.errorText}>{error}</Text>
            </View>
          )}

          {/* Form */}
          <View style={styles.formContainer}>
            <View style={styles.inputWrapper}>
              <Ionicons name="person-outline" size={20} color="#94A3B8" />

              <TextInput
                style={styles.input}
                placeholder="Enter your name"
                placeholderTextColor="#94A3B8"
                value={name}
                onChangeText={setName}
                autoCapitalize="none"
              />
            </View>
            <View style={styles.inputWrapper}>
              <Ionicons name="mail-outline" size={20} color="#94A3B8" />

              <TextInput
                style={styles.input}
                placeholder="Enter your email"
                placeholderTextColor="#94A3B8"
                value={email}
                onChangeText={setEmail}
                keyboardType="email-address"
                autoCapitalize="none"
              />
            </View>

            <View style={styles.inputWrapper}>
              <Ionicons name="lock-closed-outline" size={20} color="#94A3B8" />

              <TextInput
                style={styles.input}
                placeholder="Enter your password"
                placeholderTextColor="#94A3B8"
                secureTextEntry={!showPassword}
                value={password}
                onChangeText={setPassword}
              />

              <Pressable onPress={() => setShowPassword(!showPassword)}>
                <Ionicons
                  name={showPassword ? "eye-off-outline" : "eye-outline"}
                  size={22}
                  color="#94A3B8"
                />
              </Pressable>
            </View>

            <Pressable
              style={[
                styles.signInButton,
                isLoading && styles.signInButtonLoading,
              ]}
              onPress={handleSignUp}
              disabled={isLoading}
            >
              {isLoading ? (
                <View style={styles.loaderContainer}>
                  <ActivityIndicator
                    size="small"
                    color={Colors.primaryForeground}
                  />
                </View>
              ) : (
                <Text style={styles.signInButtonText}>Sign Up</Text>
              )}
            </Pressable>

            {/* Footer */}
            <View style={styles.footer}>
              <Text style={styles.footerText}>Already have an account?</Text>

              <Pressable onPress={() => router.push("/sign-in")}>
                <Text style={styles.footerLink}>Sign In</Text>
              </Pressable>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default SignInScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },

  content: {
    flexGrow: 1,
    justifyContent: "center",
    paddingHorizontal: 24,
  },

  logoContainer: {
    alignItems: "center",
    marginBottom: 56,
  },

  logo: {
    width: 80,
    height: 80,

    borderRadius: 24,

    justifyContent: "center",
    alignItems: "center",

    backgroundColor: Colors.surface,

    borderWidth: 1,
    borderColor: Colors.border,
  },

  heading: {
    marginTop: 24,

    color: Colors.textPrimary,

    fontSize: 32,
    fontWeight: "700",

    letterSpacing: -1,
  },

  subHeading: {
    marginTop: 8,

    color: Colors.textSecondary,

    fontSize: 15,

    textAlign: "center",

    lineHeight: 22,

    maxWidth: 260,
  },

  formContainer: {
    gap: 16,
  },

  inputWrapper: {
    flexDirection: "row",
    alignItems: "center",

    height: 58,

    backgroundColor: Colors.input,

    borderRadius: 14,

    borderWidth: 1,
    borderColor: Colors.inputBorder,

    paddingHorizontal: 16,
  },

  input: {
    flex: 1,

    marginLeft: 12,

    color: Colors.textPrimary,

    fontSize: 15,
  },

  signInButton: {
    marginTop: 8,

    height: 58,

    borderRadius: 14,

    backgroundColor: "#fafafa",

    justifyContent: "center",
    alignItems: "center",
  },

  signInButtonText: {
    color: "#09090b",

    fontSize: 15,

    fontWeight: "700",
  },

  footer: {
    flexDirection: "row",

    justifyContent: "center",

    marginTop: 24,
  },

  footerText: {
    color: Colors.textSecondary,

    fontSize: 14,
  },

  footerLink: {
    color: Colors.textPrimary,

    fontWeight: "600",

    marginLeft: 6,
  },

  errorContainer: {
    backgroundColor: Colors.errorMuted,

    borderWidth: 1,
    borderColor: Colors.error,

    borderRadius: 12,

    padding: 14,
  },

  errorText: {
    color: "#fecaca",

    textAlign: "center",

    fontSize: 14,
  },

  loaderContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
  },
  loadingText: {
    marginLeft: 10,
    color: Colors.primaryForeground,
    fontSize: 15,
    fontWeight: "600",
  },

  signInButtonLoading: {
    opacity: 0.85,
  },
});
