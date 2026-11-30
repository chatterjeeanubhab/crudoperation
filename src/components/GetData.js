import { useState, useEffect } from "react";
import axios from "axios";
import "bootstrap/dist/css/bootstrap.min.css";

const GetData = () => {
  const [list, setlist] = useState([]);
  const [error, setError] = useState("");
  const [searchname, setsearchname] = useState("");

  //get call here
  const loadData = async () => {
    try {
      await axios.get("http://localhost:5000/employees").then((res) => {
        setlist(res.data);
      });
    } catch (err) {
      setError(error);
    }
  };
  useEffect(() => {
    loadData();
  }, []);

  const cp = list.filter((item) =>
    item.name.toLowerCase().includes(searchname.toLowerCase()),
  );
  const displayData = () =>
    cp.length == 0 ? (
      <h3 className="text-warning">
        Employee
        <h3 className=" text-primary" style={{ display: "inline" }}>
          "{searchname}"
        </h3>
        is not present in list
      </h3>
    ) : (
      cp.map((employee) => (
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
      ))
    );

  const handlechange = (e) => {
    setsearchname(e.target.value);
  };

  return (
    <div className="container mt-4">
      <div className="justify-content-center" style={{ margin: "50px" }}>
        <form>
          <div className="form-group">
            <label htmlFor="searchname" />
            <input
              type="text"
              name="searchname"
              id="searchname"
              value={searchname}
              placeholder="Enter employee name"
              className="form-control"
              onChange={handlechange}
            />
          </div>
        </form>
      </div>
      <div className="row">{displayData()}</div>
    </div>
  );
};
export default GetData;
