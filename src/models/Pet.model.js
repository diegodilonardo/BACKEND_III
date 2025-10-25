import mongoose from 'mongoose';

const MascotaSchema = new mongoose.Schema({
  name: String,
  species: String,
  adopted: Boolean,
});

export default mongoose.model('pets', MascotaSchema);
