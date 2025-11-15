import { useEffect } from "react";

const Value = ({ name, initial, type, value, setValue, unit }) => {

  useEffect(() => {
    setValue(initial || 0);
  }, [initial]);

  const displayValue = value.toFixed(2);

  return (
    <div
      className="border border-dark rounded-3 m-auto p-3 bg-light"
      style={{ width: "200px" }}
    >
      <div
        className="fw-bold text-center mb-2"
        style={{
          backgroundColor: "#007bff",
          color: "white",
          borderRadius: "8px",
          padding: "5px",
        }}
      >
        {displayValue} {unit}
      </div>

      <h5 className="text-center text-primary fw-bold">{name}</h5>

      <div className="d-flex justify-content-between align-items-center mt-2">
        <button
          className="btn btn-danger"
          onClick={() => setValue((p) => p - 1)}
        >
          &minus;
        </button>

        <div className="fs-5 fw-bold">{displayValue}</div>

        <button
          className="btn btn-success"
          onClick={() => setValue((p) => p + 1)}
        >
          +
        </button>
      </div>
    </div>
  );
};

export default Value;
