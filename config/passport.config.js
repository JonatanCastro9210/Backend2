import passport from "passport";
import { Strategy as JwtStrategy, ExtractJwt } from "passport-jwt";
import UserModel from "../dao/models/user.model.js"

const initializePassport = () => {

    passport.use(
        "current",
        new JwtStrategy(
            {
                jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
                secretOrKey: process.env.JWT_SECRET
            },
            async (jwt_payload, done) => {
                try { 

                    const user = await UserModel.findById(jwt_payload.id);

                    if (!user) {
                        return done(null, false);
                    }

                    return done (null, user);

                } catch (error) {
                    return done(error, false);
                }
            }
        )
    );
};

export default initializePassport;