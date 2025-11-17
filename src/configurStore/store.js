import {legacy_createStore as createStore} from "redux";
import {rootReducer} from "../reducers/rootReduser.js";

const initialState = {
    user: {
        name: 'Monstr',
        avatar: 'https://gravatar.com/avatar/000?d=identicon'
    },
    stats: {
        followers: 0,
        following: 0

    }
}
export const store = createStore(rootReducer, initialState)