import type { Request, Response, NextFunction } from "express";
import { body, param, validationResult } from "express-validator";

export const validateIdTaller = async (req: Request, res: Response, next: NextFunction) => {
  await param("id")
    .isInt().withMessage("El id debe ser un numero entero")
    .custom(value => value > 0).withMessage("El id_taller no puede ser menor o igual a 0")
    .run(req);

  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ error: errors.array() });
  }
  next();
};



export const validateTallerBody = async (req: Request, res: Response, next: NextFunction) => {

    await body('tipo_taller')
    .notEmpty().withMessage("El tipo de taller es obligatorio")
    .isLength({max: 255}).withMessage('El tipo de taller debe tener hasta 255 caracteres de ahi no pasa')
    .run(req)

    await body('descripcion_taller')
    .notEmpty().withMessage('la descripcion del taller es obligatoria')
    .isLength({max: 255}).withMessage('La descripcion del taller debe tener hasta 255 caracteres de ahi no pasa')
    .run(req)

    await body('horario_taller')
    .notEmpty().withMessage('el horario del taller es obligatorio')
    .isISO8601().withMessage('el horario del taller debe ser un horario valido (YYY-MMM-DDD)')
    .toDate()
    .run(req)

    await body('cupos_taller')
    .notEmpty().withMessage('Los cupos del taller son obligatorios')
    .isInt({min:0}).withMessage('La cantidad de cupos deben ser un numero mayor o igual a 0')
    .run(req)


    const errors = validationResult(req)
    if(!errors.isEmpty()){
        return res.status(400).json({errors: errors.array()})
    }

    next()
}