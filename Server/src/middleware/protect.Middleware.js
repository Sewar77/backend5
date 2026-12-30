import jwt from "jsonwebtoken"

export const protect = (req, res, next) => {
    try {
        // read tokens
        const tokens = req.headers?.authorization.split(' ')[1]
        /*
            req.headers.authorization: Bearer {tokens}
        */
        //  {}
        if (!tokens) {
            return res.status(401).json({ message: "unautherized access" })
        }

        const payload = jwt.verify(tokens, process.env.JWT_SECRET) //payload=user

        // req
        req.user = payload;
        next() // go to the NEXT function
    } catch (error) {
        console.log(error);

        return res.status(500).json({ message: "internal server error in tokens, tokens are invalid" })
    }
}



