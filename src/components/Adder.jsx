import { useState } from "react";
import Value from "./Value";

const Adder = ({ name }) => {

    const [a, setA] = useState(0)
    const [b, setB] = useState(0)

    return(
        <div className="border border-black border-2 rounded-3 p-3 mx-auto mt-3"
        style={{width: 'fit-content'}}>
            <h1 className="text-center text-primary">{name || 'ADDER'}</h1>
            <div className="d-flex justify-content-between align-items-center">
                <div className="badge bg-secondary fs-5">A = {a}</div>
                <div className="badge bg-primary fs-5">A + B = {a + b}</div>
                <div className="badge bg-secondary fs-5">B = {b}</div>
            </div>
            <div className="d-flex gap-2">
                <Value name ={'A'} value={a} setValue={setA} />
                <Value name ={'B'} value={b} setValue={setB}/>
            </div>
        </div>
    );
};

export default Adder
