import { Router } from "express";
import { InscripcionesController } from "../controllers/InscripcionesController";
import { validateIdInscripcion, validateInscripcionBody } from "../middleware/Inscripciones";
import { handleInputErrors } from "../middleware/validation";

const router = Router()

router.get('/', InscripcionesController.getAllIncripciones)

router.get('/usuario/:id_usuario', 
    validateIdInscripcion,
    handleInputErrors,
    InscripcionesController.getByIdInscripcion
)
router.post('/', 
    validateInscripcionBody,
    handleInputErrors,
    InscripcionesController.crearIncripciones
)

router.put('/:id',
    validateIdInscripcion,
    validateInscripcionBody,
    handleInputErrors,
    InscripcionesController.ActualizarInscripcion
)

router.delete('/:id', 

    handleInputErrors,
    InscripcionesController.EliminarInscripcion
)


export default router