import UserDTO from "../dto/user.dto.js";

export const currentUser = (req, res) => {

    try {

        const user = req.user;

        if (!user) {
            return res.status(401).json({
                error: "No Autenticado"
            });
        }

        //DTO para eveitar Datos Sensibles
        const userDTO = new UserDTO(user);

        res.json({
            status: "sucess",
            payload: userDTO
        });
    } catch (error) {
        res.status(500).json({
            error: "Error al obtener usuario actual"
        });
    }
};