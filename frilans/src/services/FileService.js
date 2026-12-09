import { v4 as uuidv4 } from "uuid";

class FileService {
  async saveFile(file) {
    try {
      if (!file) {
        throw new Error("Файл не передан");
      }
      const MAX_SIZE = 5 * 1024 * 1024; 

      if (file.size > MAX_SIZE) {
        throw new Error("Файл слишком большой, Максимум 5 МБ.");
      }

      const typeImage = [
        "image/jpeg",
        "image/jpg",
        "image/png",
        "image/gif",
        "image/webp",
      ];

      if (!typeImage.includes(file.mimetype)) {
        throw new Error(
          "Неверный формат. Разрешены только JPG, JPEG, PNG, WEBP, GIF.",
        );
      }

      const fileType = file.name.split(".").pop();
      const filename = `${uuidv4()}.${fileType}`;
      const filePath = `./uploads/${filename}`;

      await file.mv(filePath);

      return filePath;
    } catch (error) {
      throw new Error("Ошибка при добавлении картинки");
    }
  }
}

export default new FileService();