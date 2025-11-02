// import jwt from "jsonwebtoken";

// const userAuth = async (req, res, next) => {
//     const { token } = req.cookies;

//     if(!token){
//         return res.status(401).json({ success: false, message: "Unauthorized access" });
//     }

//     try {
//         const tokenDecode = jwt.verify(token, process.env.JWT_SECRET);

//         if(tokenDecode.id){
//             req.body.userId = tokenDecode.id;
            
//         }else {
//             return res.status(401).json({ success: false, message: "Unauthorized access" });
//         }
        
//         next();

//     } catch (error) {
//         return res.status(500).json({ success: false, message: error.message });
        
//     }

// }



// export default userAuth;


// import jwt from "jsonwebtoken";

// const userAuth = (req, res, next) => {
//   const { token } = req.cookies;

//   if (!token) {
//     return res.status(401).json({
//       success: false,
//       message: "Unauthorized access: Token missing",
//     });
//   }

//   try {
//     const decoded = jwt.verify(token, process.env.JWT_SECRET);

//     if (!decoded || !decoded.id) {
//       return res.status(401).json({
//         success: false,
//         message: "Unauthorized access: Invalid token",
//       });
//     }

//     // ✅ Attach user info to request object
//     req.user = { id: decoded.id };

//     next();
//   } catch (error) {
//     return res.status(401).json({
//       success: false,
//       message: "Unauthorized: Invalid or expired token",
//     });
//   }
// };

// export default userAuth;

import jwt from "jsonwebtoken";

const userAuth = (req, res, next) => {
  console.log("🔐 Incoming Auth Request");
  console.log("📦 Cookies Received:", req.cookies);

  const { token } = req.cookies;

  if (!token) {
    console.log("❌ No token found");
    return res.status(401).json({
      success: false,
      message: "Unauthorized access: Token missing",
    });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    console.log("✅ Token decoded:", decoded);

    if (!decoded?.id) {
      console.log("❌ Invalid token payload");
      return res.status(401).json({
        success: false,
        message: "Unauthorized access: Invalid token",
      });
    }

    req.user = { id: decoded.id };
    next();
  } catch (error) {
    console.log("❌ JWT verification error:", error.message);
    return res.status(401).json({
      success: false,
      message: "Unauthorized: Invalid or expired token",
    });
  }
};

export default userAuth;
