import './App.css'
import Body from "./components/Body.jsx";
import Navigation from "./components/Navigation.jsx";
import {useState} from "react";
import {SchmitterContext} from "./utils/context.js";

function App() {
    const [user, setUser] = useState({
        name: 'Monstr',
        avatar: 'https://gravatar.com/avatar/000?d=identicon'
    });
    const [stats, setStats] = useState({
        followers: 42,
        following: 12
    })
    const changeAvatar= url=>{
        setUser({...user, avatar: url || user.avatar})
    }
    return (
        <div className={"app"}>
            <SchmitterContext value={{user, stats, changeAvatar}}>
                <Navigation />
                <Body />
            </SchmitterContext>
        </div>
    )
}

export default App
