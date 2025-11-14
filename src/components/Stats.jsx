import Avatar from "./Avatar.jsx";
import {SchmitterContext} from "../utils/context.js";
import {useContext} from "react";

const Stats = () => {
    const {user,stats}= useContext(SchmitterContext);
    return (
        <div className={"user-stats"}>
            <div>
                <Avatar  />
                {user.name}
            </div>
            <div className={"stats"}>
                <div>Followers: {stats.followers}</div>
                <div>Following: {stats.following}</div>
            </div>
        </div>
    );
};

export default Stats;