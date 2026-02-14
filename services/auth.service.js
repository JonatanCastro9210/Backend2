import { comparePassword, hasPassword } from "../utils/hash.js";

export const restPassword = async (user, newPassword) => {

    //Verifica que no sea la misma contraseña
    const isSamePassword = await comparePassword(newPassword, user.password);

    if (isSamePassword) {
        throw new Error("No puede usar la misma contraseña anterior");
    }

    user.password = await hasPassword(newPassword);

    await user.save();

    return true;
};