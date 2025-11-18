import {useDispatch, useSelector} from "react-redux";
import {changeAvatar, changeName} from "../features/user/userSlice.js";

const Avatar = ({size}) => {
    const {name,avatar}=useSelector(state => state.user);
    const dispatch = useDispatch();
    return (
        <img
            onClick={()=> {
                const url=prompt('Enter Avatar');
                dispatch(changeAvatar(url))
            }}
            onContextMenu={e=>{
                e.preventDefault();
                const name=prompt('Enter Name');
                dispatch(changeName(name));
            }}
            className={`user-avatar ${size ?? ''}`} src={avatar} alt={name} />
    );
};

export default Avatar;