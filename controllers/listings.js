const Listing=require("../models/listing");

module.exports.index=async(req,res)=>{
     const allListing=await Listing.find({});
    res.render("listings/index.ejs",{allListing});
   };

module.exports.renderNewForm=(req,res)=>{
    res.render("listings/new.ejs");
};

module.exports.showListing=async(req,res)=>{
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
};


module.exports.createListing=async(req,res,next)=>{
    // if(!req.body.listing){
    //     throw new ExpressError(400,"Send Valid data for listing!!");
    // }

     let url=req.file.path;
     let filename=req.file.filename;
    //  console.log(url,"...",filename);

    const newListing= new Listing(req.body.listing);
    console.log(req.user);
    newListing.owner=req.user._id;
    
    // saving url and filename
    newListing.image={url,filename};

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
};

module.exports.renderEditForm=async(req,res)=>{
    let {id}=req.params;
    const listing=await Listing.findById(id);

     if(!listing){
        req.flash("error","Listing you requested for does not exist!");
        res.redirect("/listings");
    }
    else{
        // Prepare the image for preview- we will change its pixel only
     let originalImageUrl=listing.image.url;
    originalImageUrl = originalImageUrl.replace("/upload","/upload/w_250");
     res.render("listings/edit.ejs",{listing,originalImageUrl});
    } 
};

module.exports.updateListing=async(req,res)=>{
    //   if(!req.body.listing){
    //     throw new ExpressError(400,"Send Valid data for listing!!");
    // }
   
    // await Listing.findByIdAndUpdate(id,{...req.body.listing});
    // let listingdata= await Listing.findById(id);
    // res.render("listings/show.ejs",{listingdata});

     let {id}=req.params;

    //  Perform the update on basic text fields first
    let listing = await Listing.findByIdAndUpdate(id,{...req.body.listing });
    
    //  Handle the image object update safely
      if(typeof req.file !== "undefined"){
         let url=req.file.path;
        let filename=req.file.filename;
        listing.image = { url,filename };
        await listing.save();
   }

    req.flash("success","Listing updated!!");
    //  Redirect to the show page cleanly
    res.redirect(`/listings/${id}`);
};

module.exports.destroyListing=async(req,res)=>{
    let {id}=req.params;
    let deletedListing=await Listing.findByIdAndDelete(id);
    req.flash("success","Listing deleted!");
    console.log(deletedListing);
    res.redirect("/listings");
  };

