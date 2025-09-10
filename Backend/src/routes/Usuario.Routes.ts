import { Router } from "express";
import { UsuarioController } from "../controllers/UsuarioController";
import { validateIdUsuario, validateusuarioBody, validateUsuarioExiste } from "../middleware/Usuario";
import { handleInputErrors } from "../middleware/validation";

const router = Router();

router.post('/login', UsuarioController.loginUser)

router.get("/", UsuarioController.getAll);
router.get("/:id", UsuarioController.getUserId);

router.post('/', 
    validateUsuarioExiste,
    validateUsuarioExiste,
    handleInputErrors,
    UsuarioController.CrearUser
)

router.put('/:id', 
    validateIdUsuario,
    validateusuarioBody,
    handleInputErrors,
    UsuarioController.ActualizarUser
)

router.delete('/:id',
    UsuarioController.eliminarUserId    
)

export default router;