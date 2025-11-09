import { useRouter } from "expo-router";
import { useEffect } from "react";
import { useUser } from "../../hooks/useUser";
import Loader from "../Loader";

export const AuthOnly = ({children}) => {
    const {user, authChecked} = useUser();
    const redirect = useRouter();

    useEffect(() => {
        if ( authChecked && user === null ) {
            redirect.replace("/login");
        }
    }, [authChecked, user]);

    if ( !authChecked || !user ) {
        return <Loader />;
    }

    return children;
}