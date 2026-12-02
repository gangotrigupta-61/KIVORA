const express=require("express");
const router=express.Router();
const wrapAsync=require("../utils/wrapAsync.js");
const Listing=require("../models/listing.js");
// const ExpressError=require("../utils/ExpressError.js");
// const {listingSchema,reviewSchema}=require("../schema.js");
const {isLoggedIn,isOwner,validateListing}=require("../middleware.js");
const listingController=require("../controllers/listing.js");

//  Index Route
router.get("/",wrapAsync(listingController.index));

// New Route
router.get("/new",isLoggedIn,(req,res)=>{
    // console.log(req.user);
   res.render("listings/new.ejs");
});

// Show Route
router.get("/:id",wrapAsync(async(req,res)=>{
    let {id}=req.params;
    let listingdata= await Listing.findById(id).populate({
        path:"reviews",
        populate:{
            path:"author",
        },
    })
    .populate("owner");
    if(!listingdata){
        req.flash("error","Listing you requested for does not exist!");
        res.redirect("/listings");
    }
    else{
    console.log(listingdata);
    res.render("listings/show.ejs",{listingdata});
    }

}));

// edit route
router.get("/:id/edit",
    isLoggedIn,
    isOwner,
    wrapAsync(async(req,res)=>{
    let {id}=req.params;
    const listing=await Listing.findById(id);

     if(!listing){
        req.flash("error","Listing you requested for does not exist!");
        res.redirect("/listings");
    }
    else{
 res.render("listings/edit.ejs",{listing});
    }
    
}));

// create route
router.post("/",
    isLoggedIn,
   
    validateListing,
    wrapAsync(async(req,res,next)=>{

    // if(!req.body.listing){
    //     throw new ExpressError(400,"Send Valid data for listing!!");
    // }

    const newListing= new Listing(req.body.listing);
    console.log(req.user);
    newListing.owner=req.user._id;

    await newListing.save();
    req.flash("success","New listing Created!");
    res.redirect("/listings");

    // if(!newListing.description){
    //     throw new ExpressError(404,"Description is missing!")
    // }
    //  if(!newListing.title){
    //     throw new ExpressError(404,"title is missing!")
    // }
    //  if(!newListing.location){
    //     throw new ExpressError(404,"location is missing!")
    // }

    // await newListing.save();
    // res.redirect("/listings");
})
);

// Update Route
router.put("/:id",
    isLoggedIn,
    isOwner,
    validateListing,
    wrapAsync(async(req,res)=>{
    //   if(!req.body.listing){
    //     throw new ExpressError(400,"Send Valid data for listing!!");
    // }
   
    // await Listing.findByIdAndUpdate(id,{...req.body.listing});
    // let listingdata= await Listing.findById(id);
    // res.render("listings/show.ejs",{listingdata});

     let {id}=req.params;

    // 1. Separate the image object from the rest of the text fields
    let { image, ...updateData } = req.body.listing;
    
    // 2. Perform the update on basic text fields first
    let listing = await Listing.findByIdAndUpdate(id, updateData, { new: true });

    
    // 3. Handle the image object update safely
    if (image && image.url && image.url.trim() !== "") {
        listing.image = { url: image.url };
        await listing.save();
    }
    req.flash("success","Listing updated!!");
    // 4. Redirect to the show page cleanly
    res.redirect(`/listings/${id}`);
}));

// delete route
router.delete("/:id",
    isLoggedIn,
    isOwner,
    wrapAsync(async(req,res)=>{
    let {id}=req.params;
    let deletedListing=await Listing.findByIdAndDelete(id);
    req.flash("success","Listing deleted!");
    console.log(deletedListing);
    res.redirect("/listings");
  })
);

module.exports=router;