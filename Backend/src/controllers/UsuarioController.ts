import type { Request, Response } from "express";
import { Usuario } from "../models/Usuario";
import bcrypt from 'bcryptjs'
import jwt  from "jsonwebtoken";

//TENER EN CEUNTA PARA EL CONSUMO EN EL FRONTEND LOS CAMPOS

export class UsuarioController {
  static getAll = async (req: Request, res: Response) => {
    try {
      console.log("GET API/USER - OBTENER LOS USUARIOS");
      const usuarios = await Usuario.findAll({
        order: [
          ["id_usuario", "ASC"], //Tner en cuenta si vamos a usar las fechas createdAt
        ],
      });
      res.json(usuarios);
    } catch (error) {
      res.status(500).json({ error: "Ocurrio un error al obtener usuarios" });
    }
  };

  static getUserId = async (req: Request, res: Response) => {
    console.log("desde get id: /api/user");
    try {
      const { id } = req.params;
      const usuario = await Usuario.findByPk(id);
      if (!usuario) {
        const error = new Error("Usuario no encontrado");
        return res.status(404).json({ error: error.message });
      }
      res.json(usuario);
    } catch (error) {
      res.status(500).json({ error: "Hubo un error" });
    }
  };


  /*static CrearUser = async (req: Request, res: Response) => {
    try {
      console.log(req.body);
      const user = new Usuario(req.body);
      await user.save();
      res.status(201).json("USUARIO CREADO CORRECTAMENTE");
    } 
    catch (error) {
      res.status(500).json({ error: "Ocurrio un error al crear usuario" });
      console.error(error);
    }
  };*/

    static CrearUser = async (req: Request, res:Response) => {
    console.log(req.body)
    try{
      const{
        nombre,
        apellido,
        correo,
        contrasena, //CAMPOS DEL USUARIO QUE ESTAN EN EL FRONTEND
        telefono,
        fecha_registro,
      } = req.body;

      if(
        !nombre ||
        !apellido ||
        !correo || //Validacion de los campos
        !telefono ||
        !contrasena 
      ){
        res.status(400).json({ error: "Todos los campos son obligatorios" })
        return
      }
      const fechaRegistro = fecha_registro ? new Date(fecha_registro) : new Date();
      const existe = await Usuario.findOne({ where: { correo } });
      if (existe) {
       res.status(409).json({ error: "El correo ya está registrado" });
       return
      }

      const saltRounds = 10
      const hash = await bcrypt.hash(contrasena, saltRounds); //Contraseña encryptada

      const usuario = await Usuario.create({
        nombre,
        apellido,
        correo: correo.toLowerCase(),
        contrasena: hash,
        telefono,
        fecha_registro: fechaRegistro,
      });

     
      const { contrasena: _, ...datosUsuario } = usuario.toJSON();
      res.status(201).json({message: "Usuario registrado correctamente", usuario: datosUsuario});
    }catch(error){
      console.error('Error al crear el usuario:', error)
      res.status(500).json({error: "Error al crear el usuario"})
    }
  }


  static loginUser = async (req: Request, res: Response) => {
    const { correo, contrasena } = req.body;

    if (!correo || !contrasena) {
      res.status(400).json({ error: "Correo y contraseña son obligatorios" });
      return;
    }

    try {
      const usuario = await Usuario.findOne({
        where: { correo }});

      if (!usuario) {
        res.status(401).json({ error: "Usuario o contraseña incorrectos" });
        return;
      }

      const validPassword = await bcrypt.compare(
        contrasena,
        usuario.contrasena
      );
      if (!validPassword) {
        res.status(401).json({ error: "Usuario o contraseña incorrectos" });
        return;
      }

      
      const token = jwt.sign(
    { IdUsuario: usuario.id_usuario, nombre: usuario.nombre },
        process.env.JWT_SECRET || "clave_secreta",
        { expiresIn: "30d" }
      );

      res.json({
        token,
        usuario: {
          IdUsuario: usuario.id_usuario,
          Nombre: usuario.nombre,
          Apellido: usuario.apellido,
        },
      });
    } catch (error) {
      console.error(error);
      res.status(500).json({ error: "Error interno del servidor" });
    }
  };

   static ActualizarUser = async (req: Request, res: Response) => {
    //console.log('desde update: /api/user')
    try {
      const { id } = req.params;
      const usuario = await Usuario.findByPk(id);
      if (!usuario) {
        const error = new Error("User no encontrado");
        return res.status(404).json({ error: error.message });
      }
      await usuario.update(req.body);
      res.json("Usuario Actualizado Correctamente");
    } catch (error) {
      res.status(500).json({ error: "Hubo un error al atualizar usuario" });
    }
  };

  static eliminarUserId = async (req: Request, res: Response) => {
    console.log("desde delete: /api/user");
    try {
      const { id } = req.params;
      const usuario = await Usuario.findByPk(id);
      if (!usuario) {
        const error = new Error("Usuarion no encontrado");
        return res.status(404).json({ error: error.message });
      }
      await usuario.destroy();
      res.json("Usuario eliminado correctamente");
    } catch (error) {
      res.status(500).json({ error: "Hubo un error al eliminar" });
    }
  };

}


