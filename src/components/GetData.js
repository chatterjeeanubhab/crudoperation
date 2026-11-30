import { useState, useEffect } from "react";
import axios from "axios";
import "bootstrap/dist/css/bootstrap.min.css";

const GetData = () => {
  const [list, setlist] = useState([]);
  const [error, setError] = useState("");

  //get call here
  const loadData = async () => {
    try {
      await axios.get("http://localhost:5000/employees").then((res) => {
        setlist(res.data);
        console.log(res.data);
      });
    } catch (err) {
      setError(error);
    }
  };
  useEffect(() => {
    loadData();
  }, []);

  const displayData = () =>
    list.map((employee) => (
      <div className="col-sm-6 col-lg-4 mb-3" key={employee.id}>
        <div className="card h-100 border-primary shadow-sm">
          <div className="card-header bg-primary bg-gradient text-white">
            Employee #{employee.id}
          </div>
          <div className="card-body">
            <h5 className="card-title text-primary">{employee.name}</h5>
            <p className="card-text">
              <strong>Email:</strong> {employee.email}
            </p>
            <p className="card-text">
              <strong>Date of joining:</strong> {employee.doj}
            </p>
          </div>
        </div>
      </div>
    ));

  return (
    <div className="container mt-4">
      <div className="row">{displayData()}</div>
    </div>
  );
};
export default GetData;
