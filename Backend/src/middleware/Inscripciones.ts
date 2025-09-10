import type { Request, Response, NextFunction } from "express";
import { param, validationResult, body } from "express-validator";



export const validateIdInscripcion = async(req: Request, res: Response, next:NextFunction) => {
    await param('id_usuario').isInt().withMessage('El id no debe ser vacio') //Tomaear en cuenta errores aqui que me quitaron tiempo en vez de id debe especificarse con que se relaciona
    .custom(value => value > 0)
    .withMessage('Id no puede ser menor a 0')
    .run(req)


    const errors = validationResult(req)
    if(!errors.isEmpty()){
        res.status(400).json({errors: errors.array()})
        return
    }
    next()
}

console.log('Validar')
export const validateInscripcionBody = async(req: Request, res:Response, next: NextFunction) => {
    await body('fecha_inscripcion')
    .notEmpty().withMessage('La fecha inscripcion no debe estar vacia')
    .isISO8601().withMessage('La fecha inscripcion debe ser una fecha válida (YYYY-MM-DD)')
    .run(req)

    await body('id_usuario')
    .isInt().withMessage('El id del usuario debe ser un numero entero')
    .custom(value =>  value > 0).withMessage('El id del usuairo no debe ser menor a 0')
    .run(req)

    await body('id_taller')
    .isInt().withMessage('El id del taller debe ser un numero entero')
    .custom(value => value > 0).withMessage('El id del usuarion no debe ser menor a 0')
    .run(req)

    const errors = validationResult(req)
    if(!errors.isEmpty()){
        return res.status(400).json({errors: errors.array()})
    }
    next()
}
