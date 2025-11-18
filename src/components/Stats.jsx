import Avatar from "./Avatar.jsx";
import {useDispatch, useSelector} from "react-redux";
import {FOLLOWERS, FOLLOWING} from "../utils/constants.js";
import {changeStats} from "../features/stats/statsSlice.js";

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
                    onClick={() => dispatch(changeStats({statsType: FOLLOWERS, sum: 1}))}
                    onContextMenu={e => {
                        e.preventDefault();
                        dispatch(changeStats({statsType: FOLLOWERS, sum: -1}))
                    }}
                >Followers: {followers}</div>
                <div
                    onClick={() => dispatch(changeStats({statsType: FOLLOWING, sum: 1}))}
                    onContextMenu={e => {
                        e.preventDefault();
                        dispatch(changeStats({statsType: FOLLOWING, sum: -1}))
                    }}

                >Following: {following}</div>
            </div>
        </div>
    );
};

export default Stats;