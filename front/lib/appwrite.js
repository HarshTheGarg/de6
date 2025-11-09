import { Client, Account, Databases } from "react-native-appwrite";

export const client = new Client()
  .setProject("690b14940032de562b6c")
  .setPlatform("com.example.de6");

export const account = new Account(client);
export const databases = new Databases(client,);
