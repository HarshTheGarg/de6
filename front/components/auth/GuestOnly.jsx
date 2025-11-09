import { useRouter } from "expo-router";
import { useEffect } from "react";
import { useUser } from "../../hooks/useUser";
import { Loader } from "../Loader";

export const GuestOnly = ({children}) => {
    const {user, authChecked} = useUser();
    const redirect = useRouter();

    useEffect(() => {
        if ( authChecked && user !== null ) {
            redirect.replace("/");
        }
    }, [authChecked, user]);

    if ( !authChecked ) {
        return <Loader />;
    }

    return children;
}