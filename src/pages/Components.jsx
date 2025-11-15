import { useState } from "react"
import RadixCounter from "../components/RadixCounter";
import Adder from "../components/Adder";
import Timer from "../components/Timer";
import Temperature from "../components/Temperature";
import Value from "../components/Value"

const Components = () => {
  const [counter, setCounter] = useState(0)
  return (
    <div className="container py-4">

      <h1 className="text-center fw-bold">
        REACT COMPONENTS
      </h1>


      <div className="row g-4 mb-4">
        <div className="col-md-6 d-flex justify-content-center">
          <RadixCounter />
        </div>
        <div className="col-md-6 d-flex justify-content-center">
          <Adder name="ADD" />
        </div>
      </div>


      <div className="row g-4">
        <div className="col-md-6 d-flex justify-content-center">
          <Timer />
        </div>
        <div className="col-md-6 d-flex justify-content-center">
          <Temperature />
        </div>
      </div>

      <div className="row g-4">
        <div className="col-md-6 d-flex justify-content-center">
          <Value name={'COUNTER'} value={counter} setValue={setCounter} />
        </div>

      </div>
    </div>
  );
};

export default Components;
