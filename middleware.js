module.exports.isLoggedIn= (req,res,next)=>{
  console.log(req.path,"..",req.originalUrl);
  console.log(req.user);
      if(!req.isAuthenticated()) {

        // saving redirectURL

        req.session.redirectUrl = req.originalUrl;
        req.flash("error","You must be logged in to create listing!!");
           return res.redirect("/login");
    }
    next();
}


// as soon as login returns true passport clears the data of req.session and so saved redirct Url gets lost. Hence we will save the redirectURL to our locals and passport cannot access but we can accesss it anywhere.

module.exports.saveRedirectUrl=(req,res,next)=>{
  if(req.session.redirectUrl){
    res.locals.redirectUrl=req.session.redirectUrl;
  }
  next();
};