import type { Request, Response } from "express";
import { Taller } from "../models/Taller";

export class TallerController {

  static getAllTalleres = async (req: Request, res: Response) => {
    try {
      const talleres = await Taller.findAll({
        order: [["id_taller", "ASC"]],
      });
      res.json(talleres);
    } catch (error) {
      res.status(500).json({ error: "Ocurrió un error al obtener talleres" });
      console.error(error);
    }
  };


  static getByIdTalleres = async (req: Request, res: Response) => {
    try {
      const { id } = req.params;
      const taller = await Taller.findByPk(id);
      if (!taller) return res.status(404).json({ error: "Taller no encontrado" });
      res.json(taller);
    } catch (error) {
      res.status(500).json({ error: "Ocurrió un error al buscar el taller" });
      console.error(error);
    }
  };

  static crearTalleres = async (req: Request, res: Response) => {
    try {
      const taller = new Taller(req.body);
      await taller.save();
      res.status(201).json({ message: "Taller creado correctamente", taller });
    } catch (error) {
      res.status(500).json({ error: "Ocurrió un error al crear el taller" });
      console.error(error);
    }
  };

 
  static ActualizarTalleres = async (req: Request, res: Response) => {
    try {
      const { id } = req.params;
      const taller = await Taller.findByPk(id);
      if (!taller) return res.status(404).json({ error: "Taller no encontrado" });

      await taller.update(req.body);
      res.json({ message: "Taller actualizado correctamente", taller });
    } catch (error) {
      res.status(500).json({ error: "Ocurrió un error al actualizar el taller" });
      console.error(error);
    }
  };

  static eliminarTalleres = async (req: Request, res: Response) => {
    try {
      const { id } = req.params;
      const taller = await Taller.findByPk(id);
      if (!taller) return res.status(404).json({ error: "Taller no encontrado" });

      await taller.destroy();
      res.json({ message: "Taller eliminado correctamente" });
    } catch (error) {
      res.status(500).json({ error: "Ocurrió un error al eliminar el taller" });
      console.error(error);
    }
  };
}
