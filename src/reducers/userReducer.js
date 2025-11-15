import {CHANGE_AVATAR, CHANGE_NAME} from "../actions/userAction.js";

const initialState =
     {
        name: 'Monstr',
        avatar: 'https://gravatar.com/avatar/000?d=identicon'
    }

export const userReducer = (state=initialState, action) => {
    switch (action.type) {
        case CHANGE_AVATAR:
            return {...state, avatar: action.payload || state.avatar}
        case CHANGE_NAME:
            return {...state, name: action.payload || name}
        default:
            return state
    }
}