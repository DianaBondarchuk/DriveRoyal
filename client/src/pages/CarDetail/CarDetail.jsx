import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

function CarDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [car, setCar] = useState(null);

  useEffect(() => {
    fetch(`http://localhost:5023/api/cars/${id}`)
      .then((res) => res.json())
      .then((data) => setCar(data))
      .catch((err) => console.error("Error loading car:", err));
  }, [id]);

  if (!car) return <p className="container mt-4">Loading...</p>;

  return (
    <div className="container mt-4">
      <div className="card p-4 shadow-sm" style={{ maxWidth: "700px", margin: "0 auto" }}>
        <img
          src={car.image || "https://sharatoys.com.ua/components/com_virtuemart/shop_image/product/Detskaya_kartina_po_nomeram_BRUSHME_KIDS__Molniya_Makvin__Tachki_5e8453c54cbd2.jpg"}
          className="img-fluid rounded mb-3"
          alt={`${car.manufacturer} ${car.model}`}
          style={{ maxHeight: "400px", objectFit: "cover" }}
        />
        <h2>{car.manufacturer} {car.model}</h2>
        <ul className="list-group list-group-flush">
          <li className="list-group-item"><b>Manufacturer:</b> {car.manufacturer}</li>
          <li className="list-group-item"><b>Model:</b> {car.model}</li>
          <li className="list-group-item"><b>Year:</b> {car.year}</li>
          <li className="list-group-item"><b>Volume:</b> {car.volume} L</li>
          <li className="list-group-item"><b>Price:</b> ${car.price}</li>
          <li className="list-group-item"><b>Color:</b> {car.color}</li>
        </ul>
        {car.description && <p className="mt-3">{car.description}</p>}

        <button
          className="btn btn-secondary mt-3"
          onClick={() => navigate(-1)}
        >
          ← Back
        </button>
      </div>
    </div>
  );
}

export default CarDetail;