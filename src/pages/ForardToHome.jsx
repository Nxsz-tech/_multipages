import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

const ForwardToHome = () => {
    const navigate = useNavigate(); 

    useEffect(() => {
        navigate('../home'); 
    }, [navigate]);

    return ( 
        <>
            <h2>Forward To home</h2>
        </>
    );
}

export default ForwardToHome;
