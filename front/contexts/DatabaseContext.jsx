import { createContext, useEffect, useState } from "react";
import { databases } from "../lib/appwrite";
import { ID, Query } from "react-native-appwrite";
import { useUser } from "../hooks/useUser";

export const DatabaseContext = createContext();

const DATABASE_ID = "690f25780011ac9649a6";
const HISTORY_TABLE_ID = "history";
const ALERTS_TABLE_ID = "alerts";
const USERS_TABLE_ID = "users";

export const DatabaseProvider = ({ children }) => {
  const [alertsFetched, setAlertsFetched] = useState(false);
  const [userAlert, setUserAlert] = useState(false);

  const { user } = useUser();

  const createAlert = async (alertData) => {
    try {
      const response = await databases.createDocument(
        DATABASE_ID,
        ALERTS_TABLE_ID,
        ID.unique(),
        { ...alertData, createdBy: user.$id }
      );

      setUserAlert(true);
    } catch (error) {
      console.error("Error creating alert:", error);
      throw error;
    }
  };

  const getAlertsForBloodGroup = async (bloodGrp) => {
    setAlertsFetched(false);
    try {
      const response = await databases.listDocuments(
        DATABASE_ID,
        ALERTS_TABLE_ID,
        [Query.equal("bloodGrp", bloodGrp)]
      );
      return response.documents;
    } catch (error) {
      return [];
    } finally {
      setAlertsFetched(true);
    }
  };

  const checkUserAlert = async () => {
    try {
      const response = await databases.listDocuments(
        DATABASE_ID,
        ALERTS_TABLE_ID,
        [Query.equal("createdBy", user.$id)]
      );

      if (response.documents.length > 0) {
        setUserAlert(true);

        return response.documents;
      } else {
        setUserAlert(false);
        return [];
      }
    } catch (error) {
      console.log("Error while checking user alerts", error);
      setUserAlert(false);
      return [];
    }
  };

  const deleteAlert = async (alertId) => {
    try {
      await databases.deleteDocument(DATABASE_ID, ALERTS_TABLE_ID, alertId);
      setUserAlert(false);
    } catch (error) {
      console.error("Error deleting alert:", error);
    }
  };

  const resolveAlert = async (alertId, responderEmail) => {
    try {
      const userDetails = await databases.listDocuments(
        DATABASE_ID,
        USERS_TABLE_ID,
        [Query.equal("emailId", responderEmail)]
      );

      const userId = userDetails.documents[0].$id;

      await databases.createDocument(
        DATABASE_ID,
        HISTORY_TABLE_ID,
        ID.unique(),
        {
          donorId: userId,
        }
      );

      await deleteAlert(alertId);
      return true;
    } catch (e) {
      console.log("Error while resolving alert", e);
      return false;
    }
  };

  const getEmailIds = async (bloodGrp) => {
    try {
      const response = await databases.listDocuments(
        DATABASE_ID,
        USERS_TABLE_ID,
        [
          Query.notEqual("emailId", user.email),
          Query.equal("bloodGrp", bloodGrp),
        ]
      );
      const result = response.documents.map((doc) => doc.emailId).sort();
      return result;
    } catch {
      return [];
    }
  };

  const getUserDonations = async () => {
    try {
      const userDetails = await databases.listDocuments(
        DATABASE_ID,
        USERS_TABLE_ID,
        [Query.equal("emailId", user.email)]
      );

      const userId = userDetails.documents[0].$id;

      const response = await databases.listDocuments(
        DATABASE_ID,
        HISTORY_TABLE_ID,
        [Query.equal("donorId", userId)]
      );
      return response.documents;
    } catch (error) {
      console.log("Error fetching history", error);
      return [];
    }
  };

  useEffect(() => {
    if (user && user.$id) {
      checkUserAlert();
    }
  }, [user]);

  return (
    <DatabaseContext.Provider
      value={{
        createAlert,
        getAlertsForBloodGroup,
        alertsFetched,
        userAlert,
        setUserAlert,
        checkUserAlert,
        deleteAlert,
        getEmailIds,
        resolveAlert,
        getUserDonations,
      }}
    >
      {children}
    </DatabaseContext.Provider>
  );
};
