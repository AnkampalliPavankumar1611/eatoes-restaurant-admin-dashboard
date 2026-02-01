import {link} from "react-router-dom";
export default function Navbar(){
    return(
        <nav style={{padding:10,backgroundColor:"blue",color:"#fff"}}> 
            <link to="/" style={{marginRight:15,color:"#fff"}}>
            Dashbord
            </link>
            <link to="/menu" style={{color:"#fff"}}>
            Menu 
            </link>
        </nav>
    )
}