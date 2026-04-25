import ratelimit from "../config/upstash.js"

const rateLimiter = async (req, res, next) => {
    try {
        const ip = req.ip || req.headers["x-forwarded-for"] || "anonymous";
        const key = Array.isArray(ip) ? ip[0] : ip.toString();
        const {success} = await ratelimit.limit(`ratelimit_${key}`);

        if(!success){
            return res.status(429).json({
                message: "Too many requests"
            })
        }
        next();
    } catch (error) {
        console.log("Rate limit error", error)
        next();
    }
}

export default rateLimiter;