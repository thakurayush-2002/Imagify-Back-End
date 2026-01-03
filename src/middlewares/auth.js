const jwt =require("jsonwebtoken")

const userAuth = async(req ,res ,next)=>{
        //   console.log("Headers:", req.headers);
        //   console.log("Body:", req.body);

    const{token} = req.headers;

    if(!token){
        return res.json({success:false, message:"Not Authorized. Login Again"});

    }
    try{
        const tokenDecode = jwt.verify(token,process.env.JWT_SECRET);

        if(tokenDecode.id){
                  if (!req.body) {
                  req.body = {}
                  }
                 req.body.userId = tokenDecode.id;
        }
        else{
            return res.json({success:false,
                 message:"Not Authorized. Login Again"});
        }

        next();
    }
    catch(err){
          res.json({success:false, message:err.message});
    }
}
module.exports = userAuth