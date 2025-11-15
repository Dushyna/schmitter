import {legacy_createStore as createStore} from "redux";
import {combineReducers} from "redux";
import {userReducer} from "../reducers/userReducer.js";
import {statsReducer} from "../reducers/statsReducer.js";

const rootReducer = combineReducers({
    user: userReducer,
    stats: statsReducer,
});

export const store = createStore(rootReducer)