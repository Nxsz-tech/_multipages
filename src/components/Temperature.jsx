import { useState, useEffect, useRef } from "react";
import Value from "./Value";

const Temperature = () => {
  const [celsius, setCelsius] = useState(25.0);
  const [fahrenheit, setFahrenheit] = useState(77.0);
  const [kelvin, setKelvin] = useState(298.15);

  const lastChanged = useRef("celsius");

  useEffect(() => {
    if (lastChanged.current === "celsius") {
      setFahrenheit(celsius * 9 / 5 + 32);
      setKelvin(celsius + 273.15);
    }
  }, [celsius]);

  useEffect(() => {
    if (lastChanged.current === "fahrenheit") {
      const newC = (fahrenheit - 32) * 5 / 9;
      setCelsius(newC);
      setKelvin(newC + 273.15);
    }
  }, [fahrenheit]);

  useEffect(() => {
    if (lastChanged.current === "kelvin") {
      const newC = kelvin - 273.15;
      setCelsius(newC);
      setFahrenheit(newC * 9 / 5 + 32);
    }
  }, [kelvin]);

  return (
    <div
      className="border border-dark rounded-4 p-4 mt-5 mx-auto bg-white shadow-sm"
      style={{ width: "fit-content" }}
    >
      <h4 className="text-center fw-bold text-primary mb-3">TEMPERATURES</h4>
      <div className="d-flex justify-content-center gap-4">
        <Value
          name="CELSIUS"
          value={celsius}
          setValue={(v) => {
            lastChanged.current = "celsius";
            setCelsius(v);
          }}
          unit="°C"
        />
        <Value
          name="FAHRENHEIT"
          value={fahrenheit}
          setValue={(v) => {
            lastChanged.current = "fahrenheit";
            setFahrenheit(v);
          }}
          unit="°F"
        />
        <Value
          name="KELVIN"
          value={kelvin}
          setValue={(v) => {
            lastChanged.current = "kelvin";
            setKelvin(v);
          }}
          unit="°K"
        />
      </div>
    </div>
  );
};

export default Temperature;
