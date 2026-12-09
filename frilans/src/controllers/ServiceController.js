import Service from "../models/Service.js";
import FileService from "../services/FileService.js";

class ServiceController {
  async GetAll(req, res) {
    try {
      const services = await Service.find();
      res.status(200).json(services);
    } catch (err) {
      res.status(404).json("Ошибка при получении услуг: " + err);
    }
  }

  async GetById(req, res) {
    try {
      const { id } = req.params;
      const service = await Service.findById(id);

      if (!service) {
        return res.status(404).json("Услуга не найдена");
      }

      res.status(200).json(service);
    } catch (err) {
      res.status(400).json("Ошибка при получении услуги: " + err);
    }
  }

  async Create(req, res) {
    try {
      let fileName = null;
      if (req.files && req.files.image) {
        fileName = await FileService.saveFile(req.files.image);
      }

      const { title, description, category, price } = req.body;

      const service = await Service.create({
        title,
        description,
        category,
        price,
        image: fileName,
        userId: req.user._id,
      });

      res.status(200).json(service);
    } catch (err) {
      res.status(400).json("Ошибка при создании услуги: " + err);
    }
  }

  async Update(req, res) {
    try {
      const { id } = req.params;
      const { title, description, category, price } = req.body;

      let updateData = { title, description, category, price };

      if (req.files && req.files.image) {
        const fileName = await FileService.saveFile(req.files.image);
        updateData.image = fileName;
      }

      const service = await Service.findOneAndUpdate(
        { _id: id, userId: req.user._id },
        updateData,
        { new: true, runValidators: true }
      );

      if (!service) {
        return res.status(404).json("Услуга не найдена или нет прав на изменение");
      }

      res.status(200).json(service);
    } catch (err) {
      res.status(400).json("Ошибка при обновлении услуги: " + err);
    }
  }

  async Delete(req, res) {
    try {
      const { id } = req.params;

      const service = await Service.findOneAndDelete({
        _id: id,
        userId: req.user._id,
      });

      if (!service) {
        return res.status(404).json("Услуга не найдена или нет прав на удаление");
      }

      res.status(200).json({ message: "Услуга удалена" });
    } catch (err) {
      res.status(400).json("Ошибка при удалении услуги: " + err);
    }
  }
}

export default new ServiceController();