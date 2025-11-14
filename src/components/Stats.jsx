import Avatar from "./Avatar.jsx";
import {useDispatch, useSelector} from "react-redux";
import {changeStats} from "../actions/statsAction.js";
import {FOLLOWERS, FOLLOWING} from "../utils/constants.js";

const Stats = () => {
    const {followers, following} = useSelector(state => state.stats);
    const name = useSelector(state => state.user.name);
    const dispatch = useDispatch();
    return (
        <div className={"user-stats"}>
            <div>
                <Avatar/>
                {name}
            </div>
            <div className={"stats"}>
                <div
                    onClick={() => dispatch(changeStats(FOLLOWERS, 1))}
                    onContextMenu={e => {
                        e.preventDefault();
                        dispatch(changeStats(FOLLOWERS, -1))
                    }}
                >Followers: {followers}</div>
                <div
                    onClick={() => dispatch(changeStats(FOLLOWING, 1))}
                    onContextMenu={e => {
                        e.preventDefault();
                        dispatch(changeStats(FOLLOWING, -1))
                    }}

                >Following: {following}</div>
            </div>
        </div>
    );
};

export default Stats;