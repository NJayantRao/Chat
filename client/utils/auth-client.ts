import { createAuthClient } from "better-auth/react";
import { expoClient } from "@better-auth/expo/client";
import * as SecureStore from "expo-secure-store";

console.log(SecureStore);

export const authClient = createAuthClient({
  baseURL: "http://10.119.177.115:5000", // Base URL of your Better Auth backend.
  plugins: [
    expoClient({
      scheme: "chatclone",
      storagePrefix: "chatclone",
      storage: SecureStore,
    }),
  ],
});
