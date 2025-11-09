import { createContext, useEffect, useState } from "react";
import { account, databases } from "../lib/appwrite";
import { ID, Query } from "react-native-appwrite";

export const UserContext = createContext();

const DATABASE_ID = "690f25780011ac9649a6";
const TABLE_ID = "users";

export const UserProvider = ({ children }) => {
  const [user, setUser] = useState(null);

  const [authChecked, setAuthChecked] = useState(false);

  const login = async (email, password) => {
    console.log(`Loging in the user ${email} with ${password}`);

    try {
      const session = await account.createEmailPasswordSession(email, password);
      const userInfo = await account.get();
      const result = await databases.listDocuments(DATABASE_ID, TABLE_ID, [
        Query.equal("emailId", email),
      ]);

      if (result.documents.length === 0) {
        setUser(userInfo);
        return;
      }
      setUser({ ...userInfo, bloodGrp: result.documents[0].bloodGrp });
    } catch (error) {
      console.log("Login failed:", error);
      throw Error(error.message);
    }
  };

  const register = async (email, password) => {
    console.log(`Registering the user ${email} with ${password}`);
    try {
      const newUser = await account.create(ID.unique(), email, password);
      // console.log("User registered:", newUser);
      await login(email, password);
    } catch (error) {
      console.log("Registration failed:", error);
      throw Error(error.message);
    }
  };

  const logout = async () => {
    await account.deleteSession("current");
    setUser(null);
  };

  const setBloodGroup = async (bloodGrp) => {
    try {
      // const updatedUser
      const document = await databases.listDocuments(DATABASE_ID, TABLE_ID, [
        Query.equal("emailId", user.email),
      ]);

      await databases.updateDocument(
        DATABASE_ID,
        TABLE_ID,
        document.documents[0].$id,
        {
          emailId: user.email,
          bloodGrp: bloodGrp,
        }
      );

      setUser({ ...user, bloodGrp: bloodGrp });
    } catch (error) {
      await databases.createDocument(DATABASE_ID, TABLE_ID, ID.unique(), {
        emailId: user.email,
        bloodGrp: bloodGrp,
      });
      setUser({ ...user, bloodGrp: bloodGrp });
    }
  };

  useEffect(() => {
    const getInitialValues = async () => {
      try {
        const userInfo = await account.get();
        try {
          // const updatedUser
          const document = await databases.listDocuments(
            DATABASE_ID,
            TABLE_ID,
            [Query.equal("emailId", userInfo.email)]
          );
          setUser({ ...userInfo, bloodGrp: document.documents[0].bloodGrp });

        } catch (error) {
          setUser(userInfo);
        }
      } catch (error) {
        console.log("No active session found:", error);
        setUser(null);
      } finally {
        setAuthChecked(true);
      }
    };
    getInitialValues();
  }, []);

  return (
    <UserContext.Provider
      value={{ login, register, logout, user, authChecked, setBloodGroup }}
    >
      {children}
    </UserContext.Provider>
  );
};
