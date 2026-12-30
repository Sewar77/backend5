export const adminOnly = (req, res, next) => {
    try {
        const role = req.user.role
        if (role && role !== "admin") {
            return res.status(403).json({ message: "you dont have accees to geth there" })
        }
        next();
    } catch (error) {
        console.log(error);
        return res.status(500).json({ message: "something went wrong" })
    }
}