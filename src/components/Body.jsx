import SideBar from "./SideBar.jsx";
import Content from "./Content.jsx";

const Body = () => {
    return (
        <div className={"body"}>
            <SideBar />
            <Content/>
        </div>
    );
};

export default Body;