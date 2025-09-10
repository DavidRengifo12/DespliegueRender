import { Router } from "express";
import { TallerController } from "../controllers/TallerController";
import { validateIdTaller, validateTallerBody } from "../middleware/Taller";
import { handleInputErrors } from "../middleware/validation";

const router = Router()


router.get('/', TallerController.getAllTalleres)

router.get('/:id', TallerController.getByIdTalleres)


router.post('/', 
    validateTallerBody,
    handleInputErrors,
    TallerController.crearTalleres
)

router.put('/:id', 
    validateIdTaller,
    validateTallerBody,
    handleInputErrors,
    TallerController.ActualizarTalleres
)

router.delete('/:id',
    validateIdTaller,
    handleInputErrors,
    TallerController.eliminarTalleres
)




export default router