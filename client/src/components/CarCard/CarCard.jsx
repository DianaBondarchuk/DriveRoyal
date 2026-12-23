import { useNavigate } from "react-router-dom";

function CarCard({ car, onDelete }) {
  const navigate = useNavigate();

  return (
    <div className="col-md-4 mb-4">
      <div className="card h-100 shadow-sm">
        <img
          src={
            car.image ||
            "https://sharatoys.com.ua/components/com_virtuemart/shop_image/product/Detskaya_kartina_po_nomeram_BRUSHME_KIDS__Molniya_Makvin__Tachki_5e8453c54cbd2.jpg"
          }
          className="card-img-top"
          alt={`${car.manufacturer} ${car.model}`}
          style={{ height: "200px", objectFit: "cover", cursor: "pointer" }}
          onClick={() => navigate(`/car/${car.id}`)}
        />

        <div className="card-body">
          <h5 className="card-title">
            {car.manufacturer} {car.model}
          </h5>

          <p className="card-text">
            <b>Year:</b> {car.year} <br />
            <b>Volume:</b> {car.volume} L <br />
            <b>Price:</b> ${car.price}
          </p>
        </div>

        <div className="card-footer d-flex justify-content-between">
          <button
            className="btn btn-primary btn-sm"
            onClick={() => navigate(`/car/${car.id}`)}
          >
            Details
          </button>

          <div className="d-flex gap-2">
            <button
              className="btn btn-warning btn-sm"
              onClick={() => navigate(`/edit/${car.id}`)}
            >
              Edit
            </button>

            <button
              className="btn btn-danger btn-sm"
              onClick={() => onDelete(car.id)}
            >
              Delete
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CarCard;