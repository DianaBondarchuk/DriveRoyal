import { useState } from "react";
import { useNavigate } from "react-router-dom";

function AddCar() {
  const [car, setCar] = useState({
    manufacturer: "",
    model: "",
    year: "",
    volume: "",
    price: "",
    color: "",
    description: "",
    image: ""
  });

  const navigate = useNavigate();

  const handleChange = (e) => {
    setCar({
      ...car,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    fetch("http://localhost:5023/api/cars", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        manufacturer: car.manufacturer,
        model: car.model,
        year: Number(car.year),
        volume: Number(car.volume),
        price: Number(car.price),
        color: car.color,
        description: car.description,
        image: car.image
      })
    }).then(() => {
      navigate("/");
    });
  };

  return (
    <div className="container mt-4" style={{ maxWidth: "600px" }}>
      <h2 className="mb-3">Add Car</h2>

      <form onSubmit={handleSubmit}>
        <input name="manufacturer" placeholder="Brand (e.g. BMW)" onChange={handleChange} className="form-control mb-2" required />
        <input name="model" placeholder="Model (e.g. X5)" onChange={handleChange} className="form-control mb-2" required />
        <input name="year" type="number" placeholder="Year" onChange={handleChange} className="form-control mb-2" required />
        <input name="volume" type="number" step="0.1" placeholder="Engine Volume (e.g. 2.5)" onChange={handleChange} className="form-control mb-2" required />
        <input name="price" type="number" placeholder="Price ($)" onChange={handleChange} className="form-control mb-2" required />
        <input name="color" placeholder="Color" onChange={handleChange} className="form-control mb-2" />
        <input name="image" placeholder="Image URL" onChange={handleChange} className="form-control mb-2" />
        <textarea name="description" placeholder="Description" onChange={handleChange} className="form-control mb-3" rows="3" />

        <button className="btn btn-success">Save</button>
      </form>
    </div>
  );
}

export default AddCar;