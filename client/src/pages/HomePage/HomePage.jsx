import { useEffect, useState } from "react";
import CarList from "../../components/CarList/CarList";
import Filter from "../../components/Filter/Filter";

const API_URL = "http://localhost:5023/api/cars";

function HomePage() {
  const [allCars, setAllCars] = useState([]);
  const [cars, setCars] = useState([]);

  useEffect(() => {
    fetch(API_URL, { cache: "no-store" })
      .then((res) => res.json())
      .then((data) => {
        setAllCars(data);
        setCars(data);
      })
      .catch((err) => console.error("Error loading cars:", err));
  }, []);

  const handleFilter = (filters) => {
    const filtered = allCars.filter((car) => {
      return (
        (!filters.name || car.model.toLowerCase().includes(filters.name.toLowerCase())) &&
        (!filters.manufacturer || car.manufacturer.toLowerCase().includes(filters.manufacturer.toLowerCase())) &&
        (!filters.year || car.year.toString() === filters.year) &&
        (!filters.color || car.color.toLowerCase().includes(filters.color.toLowerCase())) &&
        (!filters.volume || car.volume.toString() === filters.volume) &&
        (!filters.minPrice || car.price >= Number(filters.minPrice)) &&
        (!filters.maxPrice || car.price <= Number(filters.maxPrice))
      );
    });

    setCars(filtered);
  };

  const handleDelete = (id) => {
    fetch(`${API_URL}/${id}`, {
      method: "DELETE",
    })
      .then((res) => {
        if (res.ok) {
          setAllCars((prev) => prev.filter((car) => car.id !== id));
          setCars((prev) => prev.filter((car) => car.id !== id));
        }
      })
      .catch((err) => console.error("Error deleting car:", err));
  };

  return (
    <div className="container mt-4">
      <Filter onFilter={handleFilter} />
      <CarList cars={cars} onDelete={handleDelete} />
    </div>
  );
}

export default HomePage;