import bcrypt from 'bcryptjs';

export const encryptPassword = async (pass) => {
    try {
        let hashedPassword = await bcrypt.hash(pass, 10);
        if (!hashedPassword) {
            throw new Error("Error while encrypt password")
        }
        return hashedPassword;
    } catch (error) {
        throw new Error(error)
    }
}