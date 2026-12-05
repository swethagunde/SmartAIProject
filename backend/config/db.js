import mongoose from 'mongoose';

let connecting;

export async function connectDB() {
  if (mongoose.connection.readyState === 1) return mongoose.connection;
  if (!process.env.MONGO_URI) throw new Error('MONGO_URI is missing. Configure the project root .env file before starting the server.');
  if (connecting) return connecting;

  mongoose.set('strictQuery', true);
  connecting = mongoose.connect(process.env.MONGO_URI)
    .then(connection => {
      console.log(`MongoDB connected: ${mongoose.connection.host}`);
      return connection;
    })
    .finally(() => { connecting = undefined; });
  return connecting;
}
