import { createContext, Dispatch, useContext, useEffect, useReducer } from "react";
import { userInitialState, userReducer } from "./userReducer";
import { IUserRecuderPaylod, userActionTypes } from "./userTypes";

interface IUserContext {
    state: IUserRecuderPaylod;
    dispatch: Dispatch<userActionTypes>
}

const UserContext = createContext<IUserContext | null>(null);

const UserProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(userReducer, userInitialState, () => {
        const userStored = localStorage.getItem('UserData');
        const tokenStored = localStorage.getItem('Token');

        return {
            user: userStored ? JSON.parse(userStored) : userInitialState.user,
            accessToken: tokenStored ? JSON.parse(tokenStored) : userInitialState.accessToken,
        }
    })

    useEffect(() => {
        if (state) {
            localStorage.setItem('UserData', JSON.stringify(state.user))
            localStorage.setItem('Token', JSON.stringify(state.accessToken))
        } else {
            localStorage.removeItem('UserData')
            localStorage.removeItem('Token')
        }
    }, [state]);

    return (
        <UserContext.Provider value={{ state, dispatch }} >
            {children}
        </UserContext.Provider>
    )
}

const useUserContext = () => {
    const context = useContext(UserContext);
    if (!context) {
        throw new Error("useCart must be used inside CartProvider");
    }
    return context;
}

export {
    UserProvider,
    useUserContext,
}
