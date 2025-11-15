
import { Outlet } from "react-router-dom";
import AppFooter from "../components/AppFooter";
import AppHeader from "../components/AppHeader";
import AppNavbar from '../components/AppNavbar'

const AppLayout = ( {Products, carts, setToken } ) => {
    return ( 
        <>
            <AppHeader/>
            <AppNavbar Products={Products} carts ={carts} setToken={setToken} />
            <Outlet />
            <AppFooter/>
        </>

     );
}
 
export default AppLayout;