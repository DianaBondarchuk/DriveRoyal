import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

function EditCar() {
  const { id } = useParams();
  const navigate = useNavigate();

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

  useEffect(() => {
    fetch(`http://localhost:5023/api/cars/${id}`)
      .then((res) => res.json())
      .then((data) => {
        setCar(data);
      });
  }, [id]);

  const handleChange = (e) => {
    setCar({
      ...car,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    fetch(`http://localhost:5023/api/cars/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        id: Number(id),
        manufacturer: car.manufacturer,
        model: car.model,
        year: Number(car.year),
        volume: Number(car.volume),
        price: Number(car.price),
        color: car.color,
        description: car.description,
        image: car.image
      })
    })
      .then((res) => {
        if (!res.ok) {
          throw new Error("Failed to update car");
        }
        navigate("/");
      })
      .catch((err) => console.error("Error updating car:", err));
  };

  return (
    <div className="container mt-4" style={{ maxWidth: "600px" }}>
      <h2 className="mb-3">Edit Car</h2>

      <form onSubmit={handleSubmit}>
        <input name="manufacturer" value={car.manufacturer} onChange={handleChange} placeholder="Brand" className="form-control mb-2" required />
        <input name="model" value={car.model} onChange={handleChange} placeholder="Model" className="form-control mb-2" required />
        <input name="year" type="number" value={car.year} onChange={handleChange} placeholder="Year" className="form-control mb-2" required />
        <input name="volume" type="number" step="0.1" value={car.volume} onChange={handleChange} placeholder="Engine Volume" className="form-control mb-2" required />
        <input name="price" type="number" value={car.price} onChange={handleChange} placeholder="Price ($)" className="form-control mb-2" required />
        <input name="color" value={car.color} onChange={handleChange} placeholder="Color" className="form-control mb-2" />
        <input name="image" value={car.image} onChange={handleChange} placeholder="Image URL" className="form-control mb-2" />
        <textarea name="description" value={car.description} onChange={handleChange} placeholder="Description" className="form-control mb-3" rows="3" />

        <button className="btn btn-warning">Update</button>
      </form>
    </div>
  );
}

export default EditCar;