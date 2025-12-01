import { Injectable, NotFoundException } from '@nestjs/common';
import { Car } from './interfaces/car.interface';
import { v4 as uuid } from 'uuid';
import { CreateCarDto, UpdateCarDto } from './dto';

@Injectable()
export class CarsService {
  private cars: Car[] = [
    {
      id: uuid(),
      brand: 'Toyota',
      model: 'Corolla',
    },
    {
      id: uuid(),
      brand: 'BMW',
      model: 'X5',
    },
    {
      id: uuid(),
      brand: 'Ford',
      model: 'Fiesta',
    },
  ];

  create(createCarDto: CreateCarDto) {
    const car: Car = {
      id: uuid(),
      ...createCarDto,
    };
    this.cars.push(car);
    return car;
  }

  findAll() {
    return `This action returns all cars`;
  }

  findOneById(id: string) {
    const car = this.cars.find((car) => car.id === id);

    if (!car) throw new NotFoundException(`Car with id '${id}' not found`);

    return car;
  }
  update(id: string, updateCarDto: UpdateCarDto) {
    let car = this.findOneById(id);

    if (updateCarDto.id && updateCarDto.id !== id)
      throw new NotFoundException(
        `Car with id '${updateCarDto.id}' not found. You can't change the car id`,
      );

    this.cars = this.cars.map((element) => {
      if (element.id === id) {
        //
        car = {
          // Exparse las propiedades del objeto que tenga
          ...car,
          // Sobreescribe las propiedades del objeto car con las del updateCarDto
          ...updateCarDto,
          id,
        };
        return car;
      }
      return element;
    });
  }

  delete(id: string) {
    const car = this.findOneById(id);
    this.cars = this.cars.filter((c) => c.id !== car.id);
    return;
  }
}
