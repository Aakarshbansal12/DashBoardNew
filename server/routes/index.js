const express = require('express');
const router = express.Router();
const upload = require('../helper/helper')
const user = require('../controller/userController');
const admin = require('../controller/adminController')
const token = require('../middleware/token')
const category = require('../controller/categoryController')
const product = require('../controller/productController')
const promo = require('../controller/promoController')
const booking = require('../controller/bookingController')
const cms = require('../controller/cmsController')
const contact = require('../controller/contactController')
const news=require('../controller/newsController')
const faq=require('../controller/faqController')
const rating=require('../controller/ratingController')


////////// USER CONTROLLER /////////////////
router.post('/signUp', user.signUp);
router.post('/logIn', user.logIn);
router.post('/verifyOtp',user.verifyOtp)
router.use(token.token);
router.get('/getAllUser', user.getAllUsers)
router.get('/getUser/:id', user.getUser)
router.post('/updateStatus/:id', user.updateStatus)
router.post('/updateUser/:id', user.updateUser)
router.post('/deleteUser/:id', user.deleteUser)
router.post('/updatePassword', user.updatePassword);

///////// ADMIN CONTROLLER /////////////////
router.get('/getAdmin', admin.getAdmin)
router.post('/updateAdminPass', admin.updateAdminPassword);
router.post('/updateAdmin', admin.updateAdmin);
router.get('/dashboard', admin.dashboard);
router.get('/userApexChart', admin.userApexChart);
router.get('/bookingApexChart', admin.bookingApexChart);

//////// CATEGORY CONTROLLER //////////////
router.post('/addCategory', category.addCategory)
router.post('/categoryStatus/:id', category.updateStatus)
router.get('/getCategory/:id', category.getCategory)
router.get('/getAllCategory', category.getAllCategory)
router.post('/deleteCategory/:id', category.deleteCategory)
router.post('/updateCategory/:id', category.updateCategory)

/////// PRODUCT CONTROLLER ///////////////
router.post('/addProduct', product.addProduct)
router.get('/getProduct/:id', product.getProduct)
router.get('/getProductList', product.getProductList)
router.post('/deleteProduct/:id', product.deleteProduct)
router.post('/updateProductStatus/:id', product.updateProductStatus)
router.post('/editProduct/:id', product.editProduct)
router.post('/deleteProductImage/:id', product.deleteProductImage)

////// PROMO CONTROLLER //////////////////
router.post('/addPromo', promo.addPromo)
router.post('/updatePromo/:id', promo.updatePromo)
router.get('/getPromo/:id', promo.getPromo)
router.get('/getAllPromo', promo.getAllPromo)
router.post('/deletePromo/:id', promo.deletePromo)
router.post('/updatePromoStatus/:id', promo.updatePromoStatus)

///// BOOKING CONTROLLER //////////
router.post('/addBooking', booking.addBooking)
router.get('/getBooking/:id', booking.getBooking)
router.get('/getAllBooking', booking.getAllBooking)
router.post('/updateBookingStatus/:id', booking.updateBookingStatus)
router.post('/updateBooking/:id', booking.updateBooking)
router.post('/deleteBooking/:id', booking.deleteBooking)

///// CMS CONTROLLER  /////////////
router.get('/getPrivacy', cms.getPrivacy);
router.post('/getPrivacy', cms.updatePrivacy);
router.get('/getTerms', cms.getTerms);
router.post('/getTerms', cms.updateTerms);
router.get('/getAboutUs', cms.getAboutUs);
router.post('/getAboutUs', cms.updateAboutUs);
router.post('/deleteAboutUsImage/:id', cms.deleteAboutUsImage);

//////// CONTATC US //////////
router.get('/getContact/:id',contact.getContact)
router.get('/getAllContact',contact.getAllContact)
router.post('/deleteContact/:id',contact.deleteContact)

//////// NEWS CONTROLLER //////////
router.post('/addNews',news.addNews)
router.post('/imageUpload',news.imageUpload)
router.get('/getAllNews',news.getAllNews)
router.get('/getNews/:id',news.getNews)
router.post('/updateNews/:id',news.updateNews)
router.post('/deleteNews/:id',news.deleteNews)

///// FAQ CONTROLLER //////////
router.post('/addFaq',faq.addFaq)
router.get('/getAllfaq',faq.getAllfaq)
router.get('/getFaq/:id',faq.getFaq)
router.post('/updateFaq/:id',faq.updateFaq)
router.post('/deleteFaq/:id',faq.deleteFaq)

////// RATING CONTROLLER ////////
router.get('/getRating/:id',rating.getRating)
router.get('/getAllRating',rating.getAllRating)
router.get('/getAvgRating',rating.getAvgRating)
router.get('/deleteRating/:id',rating.deleteRating)





module.exports = router;
