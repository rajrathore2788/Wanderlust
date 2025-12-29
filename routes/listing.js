const express = require("express");
const router = express.Router();
const wrapAsync = require("../utils/wrapAsync.js");
const { isLoggedIn, isOwner, validateListing } = require("../middleware.js");
const listingController = require("../controllers/listings.js");
const multer = require("multer");
const { storage } = require("../cloudConfig.js");
const upload = multer({ storage });
//index route
router.route("/").get(wrapAsync(listingController.index)).post(
  isLoggedIn,
  upload.single("listing[image]"),
  // validateListing,
  wrapAsync(listingController.createListing)
);
// .post((req, res) => {
//   res.send(req.body);
// });

router.get("/new", isLoggedIn, listingController.renderNewForm);

router.get("/filter/:id", wrapAsync(listingController.filter));
router.get("/search", listingController.search);

router
  .route("/:id")
  .get(wrapAsync(listingController.showListing))
  .put(
    isLoggedIn,
    isOwner,
    upload.single("listing[image]"),
    // validateListing,
    wrapAsync(listingController.updateListing)
  )
  .delete(isLoggedIn, isOwner, wrapAsync(listingController.destroyListing));

router.get(
  "/:id/edit",
  isLoggedIn,
  isOwner,
  wrapAsync(listingController.renderEditForm)
);

router.get(
  "/:id/reservelisting",
  isLoggedIn,
  wrapAsync(listingController.reserveListing)
);

module.exports = router;
// const express = require("express");
// const router = express.Router();
// const wrapAsync = require("../utils/wrapAsync.js");
// const Listing = require("../models/listing");
// const { isLoggedIn, isOwner, validateListing } = require("../middleware.js");

// // const { isLoggedIn, isOwner, validateListing } = require("../middleware.js");
// const listingController = require("../controllers/listings.js");
// // const multer = require("multer");
// // const { storage } = require("../cloudConfig.js");
// // const upload = multer({ storage });

// //index Route
// router.get("/", async (req, res) => {
//   let allListings = await Listing.find({});
//   res.render("listings/index.ejs", { allListings });
// });
// //New Route
// router.get("/new", isLoggedIn, (req, res) => {
//   res.render("listings/new.ejs");
// });
// // Show Route
// router.get(
//   "/:id",
//   wrapAsync(async (req, res) => {
//     let { id } = req.params;
//     let listing = await Listing.findById(id)
//       .populate({
//         path: "reviews",
//         populate: { path: "author" },
//       })
//       .populate("owner");
//     if (!listing) {
//       req.flash("error", "Listing you requested for does not exist!");
//       return res.redirect("/listings");
//     } else {
//       console.log(listing);
//       res.render("listings/show.ejs", { listing });
//     }
//   })
// );
// // Create Route
// router.post(
//   "/new",
//   validateListing,
//   wrapAsync(async (req, res, next) => {
//     let newListing = new Listing(req.body.listing);
//     console.log(req.user);
//     newListing.owner = req.user._id;
//     await newListing.save();
//     req.flash("success", "New Listing Created!");
//     res.redirect("/listings");
//   })
// );
// //Edit Route
// router.get(
//   "/:id/edit",
//   isLoggedIn,
//   wrapAsync(async (req, res) => {
//     let { id } = req.params;
//     let list = await Listing.findById(id);
//     if (!list) {
//       req.flash("error", "Listing you requested for does not exist!");
//       return res.redirect("/listings");
//     } else {
//       res.render("listings/edit.ejs", { list });
//     }
//   })
// );

// //Update route
// router.put(
//   "/:id",
//   isLoggedIn,
//   isOwner,
//   validateListing,
//   wrapAsync(async (req, res) => {
//     let { id } = req.params;
//     await Listing.findByIdAndUpdate(id, { ...req.body.listing });
//     req.flash("success", "Listing Updated!");
//     res.redirect(`/listings/${id}`);
//   })
// );
// //Delete route or Destroy route
// router.delete(
//   "/:id",
//   isLoggedIn,
//   wrapAsync(async (req, res) => {
//     let { id } = req.params;
//     let deleteData = await Listing.findByIdAndDelete(id);
//     req.flash("success", "Listing Deleted!");
//     res.redirect("/listings");
//   })
// );
// module.exports = router;
