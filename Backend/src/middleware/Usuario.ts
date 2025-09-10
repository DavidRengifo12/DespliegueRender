import { Request, Response, NextFunction } from "express";
import { param, validationResult, body } from "express-validator";
import { Usuario } from "../models/Usuario";


export const validateIdUsuario = async (req: Request, res: Response, next: NextFunction) =>{
    await param('id').isInt().withMessage("El ID deben ser numeros.")
    .custom(value => value > 0).withMessage("El ID no puede ser menor a 0.")
    .run(req)
    const errors = validationResult(req)
    if (!errors.isEmpty()) {
        res.status(400).json({error: errors.array()})
        return
    }
    next()
}


export const validateUsuarioExiste = async (req: Request, res: Response, next : NextFunction) =>{ 
    await body("correo").custom(async (valor) => {
        const usuarioExiste = await Usuario.findOne({
            where : {correo: valor}
        })
        if (usuarioExiste) {
            throw new Error("El correo de usuario ya esta registrado")
        }
        return true
    })
    .run(req)

    const errors = validationResult(req)
    if(!errors.isEmpty()){
        return res.status(400).json({ error: errors.array() })
    }

    next()
}


export const validateusuarioBody = async (req: Request, res: Response, next: NextFunction) =>{
    await body('nombre').notEmpty().withMessage('El nombre no puede estar vacio')
    .isLength({max: 100}).withMessage('El tamaño maximo es de 100 caracteres')
    .run(req)
 
    await body("apellido").notEmpty().withMessage("El apellido no puede estar vacio.")
    .isLength({max : 100}).withMessage("El tamano maximo es de 100 caracteres.")
    .run(req)


    await body('correo').notEmpty().withMessage('El correo no puede estar vacio')
    .isLength({max: 100}).withMessage('Demasiados caracteres para el correo')
    .custom( async (Valor) => {
        const correoExiste = await Usuario.findOne({
            where: {correo: Valor}
        })
        if(correoExiste){
            throw new Error('El correo electronico ya esta registrado')
        }
        return true
    })
    .run(req)

    await body('contrasena').notEmpty().withMessage('La contraseña no puede estar vacia')
    .isLength({max : 255}).withMessage('Contraseña demasiado larga')
    .run(req)

    await body('telefono').notEmpty().withMessage('El telefono no puede estar vacio')
    .isLength({max: 20}).withMessage('Demasiados caracteres en telefono')
    .isNumeric().withMessage('El telefono debe tener solo numeros')
    .run(req)

   const errors = validationResult(req)
    if (!errors.isEmpty()) {
        res.status(400).json({error: errors.array()})
        return
    }
    next()

}

