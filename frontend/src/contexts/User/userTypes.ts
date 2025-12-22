

export interface IUserDataViewModel {
    username: string;
    fullname: string;
    email: string;
    role: string;
}

export interface IUserRecuderPaylod {
    user: IUserDataViewModel;
    accessToken: string
}


export type userActionTypes =
    { type: 'SET_USER_DATA'; payload: IUserRecuderPaylod } |
    { type: 'DELETE_USER_DATA' }