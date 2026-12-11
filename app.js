if(process.env.NODE_ENV != "production"){
    require('dotenv').config();
}
//  console.log(process.env.SECRET);

const dns = require("dns");
dns.setServers(["8.8.8.8", "1.1.1.1"]);

const express = require("express");
const app=express();
const mongoose=require("mongoose");
const path=require("path");
const ejsMate=require("ejs-mate");


 const dbUrl= process.env.ATLASDB_URL;

// const wrapAsync=require("./utils/wrapAsync.js");
const ExpressError=require("./utils/ExpressError.js");

const {listingSchema,reviewSchema}=require("./schema.js");
// const Listing=require("./models/listing.js");
// const Review = require("./models/review.js");

const listingRouter=require("./routes/listing.js");
const reviewRouter=require("./routes/review.js");
const userRouter=require("./routes/user.js");

const methodOverride=require("method-override");

const session = require("express-session");
// now we will be using connect-mongo for production as express-session is only for development and debugging.
const MongoStore = require("connect-mongo").default;

const flash=require("connect-flash");

//Authentication 
const passport=require("passport");
const LocalStrategy=require("passport-local");
const User=require("./models/user.js");

app.use(methodOverride("_method"));
app.engine("ejs",ejsMate);

main()
.then(()=>{
    console.log("connection successful");
})
.catch((err)=>{
    console.log(err);
})

async function main(){
    // await  mongoose.connect(MONGO_URL);
     await  mongoose.connect(dbUrl);
}

app.set("view engine","ejs");
app.set("views",path.join(__dirname,"views"));
app.use(express.urlencoded({extended:true}));
app.use(express.static(path.join(__dirname,"/public")));

const store=MongoStore.create({
    mongoUrl:dbUrl,
    crypto:{
        secret:process.env.SECRET,
    },
    touchAfter: 24*3600,
});

store.on("error",()=>{
    console.log("ERROR IN MONGO SESSION STORE",err);
});

const sessionOptions={
    store,
    secret:process.env.SECRET,
    resave:false,
    saveUninitialized:true,  
    cookie:{
        expires: Date.now()+7*24*60*60*1000,
        maxAge:7*24*60*1000,
        httpOnly:true,
    },
};

// app.get("/",(req,res)=>{
//     res.send("root directory working");
// });

app.use(session(sessionOptions));
app.use(flash());

app.use(passport.initialize());
app.use(passport.session());
passport.use(new LocalStrategy(User.authenticate()));

// To serialize users into the session= store all activities of user related to session so that didn't login again and again.
passport.serializeUser(User.serializeUser());

// To deserialize users into the session= once session got ended, we delete it.
passport.deserializeUser(User.deserializeUser());

app.use((req,res,next)=>{
    res.locals.success=req.flash("success");
    res.locals.error=req.flash("error");
    // console.log(res.locals.success);
    res.locals.currUser=req.user;
    next(); 
});

// app.get("/demouser",async(req,res)=>{
//     let fakeuser=new User({
//         email:"student@gmail.com",
//         username:"delta-student",
//     });
//     let registeredUser=await User.register(fakeuser,"helloworld");
//     res.send(registeredUser);
// });

// app.get("/testlisting",(req,res)=>{
//     let samplelisting= new Listing({
//         title:"my new villa",
//         description:"selfmade",
//         price:1200,
//         location:"Lucknow",
//         country:"India"
//     });
//     res.send("testroute");
// });

app.use("/listings",listingRouter);
app.use("/listings/:id/reviews",reviewRouter);
app.use("/",userRouter);

// custom error handler
// app.use((err,req,res,next)=>{
//     res.send("Something went wrong!!");
// });

app.all("*any",(req,res,next)=>{
    next(new ExpressError(404,"Page Not Found!"));
});

// Express Error handler
app.use((err,req,res,next)=>{
   let {statusCode=500,message="Something went wrong!!"}=err;
   res.status(statusCode).render("error.ejs",{err});
//    res.status(statusCode).send(message);
});

app.listen("8080",()=>{
    console.log("server is listening on port 8080");
});