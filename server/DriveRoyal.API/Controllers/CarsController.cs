using DriveRoyal.API.Models;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;

namespace DriveRoyal.API.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class CarsController : ControllerBase
    {
        private static readonly List<Car> _cars = new()
        {
            new Car
            {
                Id = 1,
                Manufacturer = "BMW",
                Model = "X5",
                Year = 2021,
                Volume = 3.0,
                Price = 60000,
                Color = "Black",
                Description = "Luxury SUV with powerful engine",
                Image = "https://mediapool.bmwgroup.com/cache/P9/202106/P90428329/P90428329-bmw-x5-black-vermilion-edition-07-2021-600px.jpg"
            },
            new Car
            {
                Id = 2,
                Manufacturer = "Audi",
                Model = "A6",
                Year = 2020,
                Volume = 2.5,
                Price = 45000,
                Color = "White",
                Description = "Business class sedan",
                Image = "https://cdn1.riastatic.com/photosnew/auto/photo/audi_a6__589877936bx.jpg"
            },
            new Car
            {
                Id = 3,
                Manufacturer = "Toyota",
                Model = "Camry",
                Year = 2022,
                Volume = 2.5,
                Price = 30000,
                Color = "Gray",
                Description = "Reliable and comfortable sedan",
                Image = "https://dealerimages.dealereprocess.com/image/upload/2828863"
            },
            new Car
            {
                Id = 4,
                Manufacturer = "Mercedes-Benz",
                Model = "C300",
                Year = 2021,
                Volume = 2.0,
                Price = 52000,
                Color = "Silver",
                Description = "Premium sedan with advanced technology",
                Image = "https://wallpapers.com/images/hd/cool-silver-mercedes-benz-c300-jtn6bsdknk7nmigd.jpg"
            },
            new Car
            {
                Id = 5,
                Manufacturer = "Ford",
                Model = "Mustang",
                Year = 2025,
                Volume = 5.0,
                Price = 55000,
                Color = "Blue",
                Description = "Legendary American muscle car",
                Image = "https://fordauthority.com/wp-content/uploads/2025/06/2026-Ford-Mustang-GT-FX-Package-Reveal-Photos-Exterior-016-front-three-quarters.jpg"
            },
            new Car
            {
                Id = 6,
                Manufacturer = "Hyundai",
                Model = "Tucson",
                Year = 2022,
                Volume = 2.0,
                Price = 27000,
                Color = "Black",
                Description = "Modern SUV with spacious interior",
                Image = "https://tse2.mm.bing.net/th/id/OIP.NDNO6PslZFJtoteNp3URMwHaEK?w=3333&h=1875&rs=1&pid=ImgDetMain&o=7&rm=3"
            },
            new Car
            {
                Id = 7,
                Manufacturer = "Tesla",
                Model = "Model 3",
                Year = 2023,
                Volume = 1.0,
                Price = 40000,
                Color = "Red",
                Description = "Electric car with long range battery",
                Image = "https://static1.topspeedimages.com/wordpress/wp-content/uploads/2024/06/red-2024-tesla-model-3-performance-3.jpg"
            },
            new Car
            {
                Id = 8,
                Manufacturer = "Honda",
                Model = "Civic",
                Year = 2022,
                Volume = 1.8,
                Price = 22000,
                Color = "White",
                Description = "Compact car with great fuel efficiency",
                Image = "https://cdn.motor1.com/images/mgl/AkBE9P/s1/new-honda-civic-e-hev-hybrid-europe.jpg"
            }
        };

        [HttpGet]
        public ActionResult<IEnumerable<Car>> GetAll()
        {
            return Ok(_cars);
        }

        [HttpGet("{id}")]
        public ActionResult<Car> GetById(int id)
        {
            var car = _cars.FirstOrDefault(c => c.Id == id);
            if (car == null) return NotFound();
            return Ok(car);
        }

        [HttpPost]
        public ActionResult<Car> Create(Car newCar)
        {
            newCar.Id = _cars.Count > 0 ? _cars.Max(c => c.Id) + 1 : 1;
            _cars.Add(newCar);
            return CreatedAtAction(nameof(GetById), new { id = newCar.Id }, newCar);
        }

        [HttpPut("{id}")]
        public IActionResult Update(int id, Car updatedCar)
        {
            var existingCar = _cars.FirstOrDefault(c => c.Id == id);
            if (existingCar == null) return NotFound();

            existingCar.Manufacturer = updatedCar.Manufacturer;
            existingCar.Model = updatedCar.Model;
            existingCar.Year = updatedCar.Year;
            existingCar.Volume = updatedCar.Volume;
            existingCar.Price = updatedCar.Price;
            existingCar.Color = updatedCar.Color;
            existingCar.Description = updatedCar.Description;
            existingCar.Image = updatedCar.Image;

            return NoContent();
        }

        [HttpDelete("{id}")]
        public IActionResult Delete(int id)
        {
            var car = _cars.FirstOrDefault(c => c.Id == id);
            if (car == null) return NotFound();

            _cars.Remove(car);
            return NoContent();
        }
    }
}