import { userActionTypes, IUserRecuderPaylod } from "./userTypes";

const userInitialState: IUserRecuderPaylod = {
    user: {
        username: '',
        fullname: '',
        email: '',
        role: 'USER',
    },
    accessToken: ''
}

const userReducer = (state: IUserRecuderPaylod, action: userActionTypes): IUserRecuderPaylod => {
    switch (action.type) {
        case 'SET_USER_DATA':
            return {
                ...state,
                ...action.payload,
            };

        case 'DELETE_USER_DATA':
            return {
                ...userInitialState
            }

        default:
            return state;
    }

}

export {
    userInitialState,
    userReducer
}