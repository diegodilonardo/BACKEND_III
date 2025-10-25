import mongoose from 'mongoose';

const UsuarioSchema = new mongoose.Schema({
  first_name: String,
  last_name: String,
  email: String,
  password: String,
  role: String,
  mascotas: [String],
});

export default mongoose.model('users', UsuarioSchema);
