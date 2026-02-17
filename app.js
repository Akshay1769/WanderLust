const express = require('express');
const app = express();
const mongoose = require('mongoose');
const Listing = require('./models/listing.js');
const path = require('path');
const methodOverride = require('method-override');
const ejsMate = require('ejs-mate');



const MONGO_URL = 'mongodb://localhost:27017/wanderlust';
main()
.then(() => {
    console.log('Connected to MongoDB');
})

.catch((err) => {
    console.log(err);
});


 
async function main() {
    await mongoose.connect(MONGO_URL );
}

app.set("view engine","ejs");
app.set("views", path.join(__dirname,"views"));
app.use(express.urlencoded({extended:true}));
app.use(methodOverride('_method'));
app.engine("ejs", ejsMate);
app.use(express.static(path.join(__dirname, "/public")));

app.get("/", (req, res) =>  {
    res.send("Hello World");
});

//index route to show all listings
app.get("/listings", async (req,res) =>{
    const allListings = await Listing.find({});
    res.render("listings/index.ejs", {allListings}); 
    
})

//create route to create a new listing
app.get("/listings/new",  (req,res) =>{
        res.render("listings/new.ejs");
})

//show route to show details of a listing
app.get("/listings/:id", async (req,res) => {
    let {id} = req.params;
    const listing = await Listing.findById(id);
    res.render("listings/show.ejs", {listing});

    })

//create route
app.post("/listings", async(req,res) =>{
    const listing = new Listing(req.body.listings);
       await listing.save();
       res.redirect("/listings");
    })

//edit route to show the edit form
app.get("/listings/:id/edit", async (req,res) => {
    let {id} = req.params;
    const listing = await Listing.findById(id);
    res.render("listings/edit.ejs", {listing});
})

//update route
app.put("/listings/:id", async (req,res) => {
    let {id} = req.params;
    await Listing.findByIdAndUpdate(id, {...req.body.listings});
    res.redirect(`/listings/${id}`);
})
 
//delete route 
app.delete("/listings/:id", async (req,res) => {
    let {id} = req.params;
    const deleted = await Listing.findByIdAndDelete(id);
    console.log(deleted);
    res.redirect("/listings");
}) 
// app.get("/testlistings" , async (req,res) => {
//     let listing = new Listing({
//         title: "Beautiful Beach House",
//         description: "A stunning beach house with breathtaking ocean views. This property features 4 bedrooms, 3 bathrooms, and a spacious living area perfect for entertaining. Enjoy direct access to the beach, a private pool, and a large deck for outdoor dining. The interior is elegantly designed with modern amenities and stylish decor. Whether you're looking for a relaxing getaway or a luxurious vacation home, this beach house offers the perfect blend of comfort and coastal charm.",
//         price : 500,
//         location: "Malibu, California",
//         country: "USA",
//     });

//     await listing.save();
//     console.log("sample listing created");
//     res.send("Listing created successfully");

// })


app.listen(3000, () => {
    console.log('Server is running on port 3000');
});