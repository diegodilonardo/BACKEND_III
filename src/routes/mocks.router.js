// src/routes/mocks.router.js
import { Router } from "express";
import { generateUsers, generatePets } from "../mocks/mocking.js";
import User from "../models/User.model.js";
import Pet from "../models/Pet.model.js";

const router = Router();

// ✅ GET /api/mocks/mockingpets
router.get("/mockingpets", (req, res) => {
  const pets = generatePets(100);
  res.status(200).json({ status: "success", payload: pets });
});

// ✅ GET /api/mocks/mockingusers
router.get("/mockingusers", (req, res) => {
  const users = generateUsers(50);
  res.status(200).json({ status: "success", payload: users });
});

// ✅ POST /api/mocks/generateData
router.post("/generateData", async (req, res) => {
  try {
    const { users = 0, pets = 0 } = req.body;

    const mockUsers = generateUsers(Number(users));
    const mockPets = generatePets(Number(pets));

    const usersInserted = await User.insertMany(mockUsers);
    const petsInserted = await Pet.insertMany(mockPets);

    res.status(201).json({
      status: "success",
      message: `Se insertaron ${usersInserted.length} usuarios y ${petsInserted.length} mascotas.`,
    });
  } catch (error) {
    res.status(500).json({ status: "error", message: error.message });
  }
});

// ✅ DELETE /api/mocks/clearData
router.delete("/clearData", async (req, res) => {
  try {
    const usersDeleted = await User.deleteMany({});
    const petsDeleted = await Pet.deleteMany({});

    res.status(200).json({
      status: "success",
      message: `Se eliminaron ${usersDeleted.deletedCount} usuarios y ${petsDeleted.deletedCount} mascotas.`,
    });
  } catch (error) {
    res.status(500).json({ status: "error", message: error.message });
  }
});

router.get("/", async (req, res) => {
  try {
    const users = await User.find();
    res.status(200).json({ status: "success", payload: users });
  } catch (error) {
    res.status(500).json({ status: "error", message: error.message });
  }
});

export default router;
