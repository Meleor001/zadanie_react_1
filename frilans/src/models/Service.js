import mongoose from "mongoose";

const serviceSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, "Название услуги не может быть пустым"],
    trim: true,
  },
  description: {
    type: String,
    required: [true, "Описание не может быть пустым"],
    trim: true,
  },
  category: {
    type: String,
    required: [true, "Категория не может быть пустой"],
    trim: true,
  },
  price: {
    type: Number,
    required: [true, "Цена не может быть пустой"],
    min: 0,
  },
  image: {
    type: String,
  },
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
});

export default mongoose.model("Service", serviceSchema);