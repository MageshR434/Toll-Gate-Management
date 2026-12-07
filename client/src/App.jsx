import { useState, useEffect } from "react";
import axios from "axios";
import "./App.css";

function App() {

  const [regno, setRegno] = useState("");
  const [vehicle, setVehicle] = useState("");
  const [gate, setGate] = useState("");
  const [cost, setCost] = useState("");

  const [date, setDate] = useState(
    new Date().toLocaleDateString("en-GB")
  );

  const [toll, setToll] = useState([]);
  const [search, setSearch] = useState("");

  const [filterVehicle, setFilterVehicle] = useState("");
  const [filterGate, setFilterGate] = useState("");

  const [filteredData, setFilteredData] = useState(null);


  // Get All Records
  const getTollData = async () => {

    try {

      const response = await axios.get(
        "http://localhost:5000/gettoll"
      );

      setToll(response.data);
      setFilteredData(null);

    } catch (error) {

      console.log(error);
      alert("Unable to fetch records");

    }

  };


  // Load Records When Page Opens
  useEffect(() => {

    getTollData();

  }, []);


  // Vehicle Rate
  const showRate = (type) => {

    setVehicle(type);

    switch (type) {

      case "car":
        setCost(100);
        break;

      case "Van":
        setCost(120);
        break;

      case "MiniTempo":
        setCost(150);
        break;

      case "Lorry":
        setCost(200);
        break;

      default:
        setCost("");

    }

  };


  // Paid Button - Insert Data
  const handlePaid = async () => {

    if (!regno || !vehicle || !gate || !cost) {

      alert("Please fill all the details");
      return;

    }

    const item = {

      regno: regno,
      vehitype: vehicle,
      gate: gate,
      cost: cost,
      date: date

    };

    try {

      const response = await axios.post(
        "http://localhost:5000/addtoll",
        item
      );

      alert(response.data);

      setRegno("");
      setVehicle("");
      setGate("");
      setCost("");

      setDate(new Date().toLocaleDateString("en-GB"));

      setSearch("");
      setFilterVehicle("");
      setFilterGate("");

      await getTollData();

    } catch (error) {

      console.log("Payment Error:", error);

      if (error.response) {
        alert("Payment Failed: " + error.response.data);
      }
      else {
        alert("Server Connection Failed");
      }

    }
  };


  // Search Vehicle
  const showTable2 = async () => {

    if (!search.trim()) {

      alert("Please enter search details");
      return;

    }

    try {

      const response = await axios.get(
        `http://localhost:5000/search/${encodeURIComponent(search)}`
      );

      setFilteredData(response.data);

    } catch (error) {

      console.log(error);
      alert("Search Failed");

    }

  };


  // Filter Vehicle Type
  const showRate2 = async (type) => {

    setFilterVehicle(type);
    setFilterGate("");
    setSearch("");

    try {

      const response = await axios.get(
        `http://localhost:5000/vehicle/${type}`
      );

      setFilteredData(response.data);

    } catch (error) {

      console.log(error);
      alert("Vehicle Filter Failed");

    }

  };


  // Filter Gate
  const handleGateFilter = async (value) => {

    setFilterGate(value);
    setFilterVehicle("");
    setSearch("");

    if (value === "") {

      setFilteredData(null);
      return;

    }

    try {

      const response = await axios.get(
        `http://localhost:5000/gate/${value}`
      );

      setFilteredData(response.data);

    } catch (error) {

      console.log(error);
      alert("Gate Filter Failed");

    }

  };


  // Show All Records
  const showAll = () => {

    setFilteredData(null);
    setSearch("");
    setFilterGate("");
    setFilterVehicle("");

  };


  // Display Data
  const displayData =
    filteredData === null ? toll : filteredData;


  return (

    <div className="container">

      <h1>Toll Gate Management System</h1>

      <div className="form-box">

        <h2>Vehicle Payment</h2>

        <label>Enter Vehicle Reg.No:</label>

        <input
          type="text"
          placeholder="Vehicle Registration Number"
          value={regno}
          onChange={(e) => setRegno(e.target.value)}
        />

        <br /><br />

        <label>Vehicle Type:</label>

        <div className="radio-group">

          <label>
            <input
              type="radio"
              name="vehicle"
              checked={vehicle === "car"}
              onChange={() => showRate("car")}
            />
            Car
          </label>

          <label>
            <input
              type="radio"
              name="vehicle"
              checked={vehicle === "Van"}
              onChange={() => showRate("Van")}
            />
            Van
          </label>

          <label>
            <input
              type="radio"
              name="vehicle"
              checked={vehicle === "MiniTempo"}
              onChange={() => showRate("MiniTempo")}
            />
            MiniTempo
          </label>

          <label>
            <input
              type="radio"
              name="vehicle"
              checked={vehicle === "Lorry"}
              onChange={() => showRate("Lorry")}
            />
            Lorry
          </label>

        </div>

        <br />

        <label>Gate No:</label>

        <select
          value={gate}
          onChange={(e) => setGate(e.target.value)}
        >

          <option value="">Choose Gate</option>
          <option value="1">Gate 1</option>
          <option value="2">Gate 2</option>
          <option value="3">Gate 3</option>
          <option value="4">Gate 4</option>

        </select>

        <br /><br />

        <label>Cost:</label>

        <input
          type="text"
          value={cost}
          readOnly
        />

        <br /><br />

        <label>Date:</label>

        <input
          type="text"
          value={date}
          readOnly
        />

        <br /><br />

        <button onClick={handlePaid}>
          Paid
        </button>

      </div>


      {/* Amount Registry */}

      <div className="registry">

        <h1>Amount Registry</h1>

        <h3>Vehicle Type Filter</h3>

        <div className="radio-group">

          <label>
            <input
              type="radio"
              name="filterVehicle"
              checked={filterVehicle === "car"}
              onChange={() => showRate2("car")}
            />
            Car
          </label>

          <label>
            <input
              type="radio"
              name="filterVehicle"
              checked={filterVehicle === "Van"}
              onChange={() => showRate2("Van")}
            />
            Van
          </label>

          <label>
            <input
              type="radio"
              name="filterVehicle"
              checked={filterVehicle === "MiniTempo"}
              onChange={() => showRate2("MiniTempo")}
            />
            MiniTempo
          </label>

          <label>
            <input
              type="radio"
              name="filterVehicle"
              checked={filterVehicle === "Lorry"}
              onChange={() => showRate2("Lorry")}
            />
            Lorry
          </label>

        </div>

        <br />

        <label>Gate No:</label>

        <select
          value={filterGate}
          onChange={(e) => handleGateFilter(e.target.value)}
        >

          <option value="">Choose Gate</option>
          <option value="1">Gate 1</option>
          <option value="2">Gate 2</option>
          <option value="3">Gate 3</option>
          <option value="4">Gate 4</option>

        </select>

        <br /><br />

        <label>Vehicle Reg.No:</label>

        <input
          type="text"
          placeholder="Search details"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <button onClick={showTable2}>
          Search
        </button>

        <button onClick={showAll}>
          Show All
        </button>


        {/* Display Table */}

        <div className="table-container">

          <table>

            <thead>

              <tr>

                <th>Veh.Reg.No</th>
                <th>Vehicle Type</th>
                <th>Gate No</th>
                <th>Cost</th>
                <th>Date</th>

              </tr>

            </thead>

            <tbody>

              {displayData.length > 0 ? (

                displayData.map((item) => (

                  <tr key={item.id}>

                    <td>{item.regno}</td>
                    <td>{item.vehitype}</td>
                    <td>Gate {item.gate}</td>
                    <td>₹{item.cost}</td>
                    <td>{item.date}</td>

                  </tr>

                ))

              ) : (

                <tr>

                  <td colSpan="5">
                    No Records Found
                  </td>

                </tr>

              )}

            </tbody>

          </table>

        </div>

      </div>

    </div>

  );

}

export default App;