export default class UserDTO {
    constructor(user) {
        this.id = user._id;
        this.nombre = user.first_name;
        this.email = user.email;
        this.rol = user.role;
    }
}