import type { Request, Response } from "express";
import { Inscripciones } from "../models/Inscripciones";
import { Usuario } from "../models/Usuario";
import { Taller } from "../models/Taller";

export class InscripcionesController {

 
  static getAllIncripciones = async (req: Request, res: Response) => {
    try {
      const inscripciones = await Inscripciones.findAll({
        include: [Usuario, Taller],
        order: [["fecha_inscripcion", "ASC"]],
      });
      res.json(inscripciones);
    } catch (error) {
      res.status(500).json({ error: "Ocurrió un error al obtener inscripciones" });
      console.error(error);
    }
  };

  // Crear una inscripción
  static crearIncripciones = async (req: Request, res: Response) => {
    try {
      console.log("BODY recibido en /api/inscripciones:", req.body);//XD
    console.log("HEADERS:", req.headers);
      const { id_usuario, id_taller } = req.body;

      // Verificar que el usuario exista
      const usuario = await Usuario.findByPk(id_usuario);
      if (!usuario) return res.status(404).json({ error: "Usuario no encontrado" });

      // Verificar que el taller exista
      const taller = await Taller.findByPk(id_taller);
      if (!taller) return res.status(404).json({ error: "Taller no encontrado" });

      // Verificar cupos disponibles de isncripcion
      if (taller.cupos_taller <= 0) return res.status(400).json({ error: "No hay cupos disponibles" });

      // Verificar si el usuario ya se encuentra inscrito
      const yaInscrito = await Inscripciones.findOne({ where: { id_usuario, id_taller } });
      if (yaInscrito) return res.status(400).json({ error: "Usuario ya inscrito en este taller" });

      const inscripcion = await Inscripciones.create({       // Crear una inscripción
        id_usuario,
        id_taller,
        fecha_inscripcion: new Date()
      });

      // Actualizar cupos del taller
      await taller.update({ cupos_taller: taller.cupos_taller - 1 });

      res.status(201).json({ message: "Inscripción realizada correctamente", inscripcion });
    } catch (error) {
      res.status(500).json({ error: "Ocurrió un error al crear la inscripción" });
      console.error(error);
    }
  };

  // Listar inscripciones de un usuario
  static getByIdInscripcion = async (req: Request, res: Response) => {
    try {
      const { id_usuario } = req.params;
      const inscripciones = await Inscripciones.findAll({
        where: { id_usuario },
        include: [Taller],
        order: [["fecha_inscripcion", "ASC"]],
      });
      if (!inscripciones || inscripciones.length === 0) {
      return res.status(404).json({ error: "No se encontraron inscripciones para este usuario" });
    }
      res.json(inscripciones);
    } catch (error) {
      res.status(500).json({ error: "Ocurrió un error al obtener las inscripciones del usuario" });
      console.error(error);
    }
    
  };


  // Actualizar inscripción (por ejemplo, cambiar de taller)
static ActualizarInscripcion = async (req: Request, res: Response) => {
  try {
    const { id } = req.params; // id de la inscripción
    const { id_taller } = req.body;

    // Buscar inscripción
    const inscripcion = await Inscripciones.findByPk(id);
    if (!inscripcion) return res.status(404).json({ error: "Inscripción no encontrada" });

    // Verificar que el nuevo taller existe
    const tallerNuevo = await Taller.findByPk(id_taller);
    if (!tallerNuevo) return res.status(404).json({ error: "Taller no encontrado" });

    // Verificar cupos disponibles en el nuevo taller
    if (tallerNuevo.cupos_taller <= 0) return res.status(400).json({ error: "No hay cupos disponibles" });

    // Actualizar cupos del taller antiguo
    const tallerAntiguo = await Taller.findByPk(inscripcion.id_taller);
    if (tallerAntiguo) await tallerAntiguo.update({ cupos_taller: tallerAntiguo.cupos_taller + 1 });

    // Actualizar inscripción
    await inscripcion.update({ id_taller });

    // Reducir cupos del nuevo taller
    await tallerNuevo.update({ cupos_taller: tallerNuevo.cupos_taller - 1 });

    res.json({ message: "Inscripción actualizada correctamente", inscripcion });
  } catch (error) {
    res.status(500).json({ error: "Ocurrió un error al actualizar la inscripción" });
    console.error(error);
  }
};

// Eliminar inscripción
static EliminarInscripcion = async (req: Request, res: Response) => {
  try {
    const { id } = req.params; // id de la inscripción

    // Buscar inscripción
    const inscripcion = await Inscripciones.findByPk(id);
    if (!inscripcion) return res.status(404).json({ error: "Inscripción no encontrada" });

    // Recuperar taller para aumentar cupos
    const taller = await Taller.findByPk(inscripcion.id_taller);
    if (taller) await taller.update({ cupos_taller: taller.cupos_taller + 1 });

    // Eliminar inscripción
    await inscripcion.destroy();

    res.json({ message: "Inscripción eliminada correctamente" });
  } catch (error) {
    res.status(500).json({ error: "Ocurrió un error al eliminar la inscripción" });
    console.error(error);
  }
};

}
