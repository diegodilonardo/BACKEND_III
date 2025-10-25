// src/mocks/mocking.js
import { faker } from '@faker-js/faker';
import bcrypt from 'bcrypt';

const passwordHash = bcrypt.hashSync('coder123', 10);

export const generateUser = () => ({
  _id: faker.database.mongodbObjectId(),
  first_name: faker.person.firstName(),
  last_name: faker.person.lastName(),
  email: faker.internet.email(),
  password: passwordHash,
  role: faker.helpers.arrayElement(['user', 'admin']),
  pets: [],
});

export const generateUsers = (num = 50) => {
  const users = [];
  for (let i = 0; i < num; i++) {
    users.push(generateUser());
  }
  return users;
};

export const generatePet = () => ({
  _id: faker.database.mongodbObjectId(),
  name: faker.animal.dog(),
  species: faker.animal.type(),
  adopted: faker.datatype.boolean(),
});

export const generatePets = (num = 50) => {
  const pets = [];
  for (let i = 0; i < num; i++) {
    pets.push(generatePet());
  }
  return pets;
};
