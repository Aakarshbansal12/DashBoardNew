import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Login from './components/Login';
import SignUp from './components/SignUp';
import DashBoard from './components/DashBoard';
import Layout from './components/common/Layout';
import Userlist from './components/userlist/Userlist';
import ViewUser from './components/userlist/ViewUser';
import UpdateUser from './components/userlist/UpdateUser';
import UpdateAdmin from './components/admin/UpdateAdmin';
import Logout from './components/admin/Logout';
import UpdatePassword from './components/admin/Updatepassword';
import Category from './components/category/Category';
import ViewCategory from './components/category/ViewCategory';
import AddCategory from './components/category/AddCategory';
import EquipmentList from './components/equipments/EquipmentList';
import UpdateCategory from './components/category/UpdateCategory';
import AddEquipment from './components/equipments/AddEquipment';
import PromoCodeList from './components/promoCode/PromoCodeList';
import UpdatePromoCode from './components/promoCode/UpdatePromoCode';
import BookingList from './components/booking/BookingList'
import ViewBooking from './components/booking/ViewBooking';
import Privacy from './components/cms/Privacy';
import Terms from './components/cms/Terms';
import AboutUs from './components/cms/AboutUs';
import ContactList from './components/contactus/ContactList';
import ViewContact from './components/contactus/ViewContact';
import NewsList from './components/news/NewsList';
import ViewNews from './components/news/ViewNews';
import UpdateNews from './components/news/UpdateNews';
import FaqList from './components/faq/FaqList';
import ViewFaq from './components/faq/ViewFaq';
import UpdateFaq from './components/faq/UpdateFaq';
import RatingList from './components/reviews/RatingList';
import ViewRating from './components/reviews/ViewRating';
import ViewEquipment from './components/equipments/ViewEquipment';
import UpdateEquipment from './components/equipments/UpdateEquipment';
import AddPromo from './components/promoCode/AddPromo';
import AddNews from './components/news/AddNews';
import AddFaq from './components/faq/AddFaq';
import VerifyOtp from './components/VerifyOtp';


const App = () => {

  return (
    <Router>
      <Routes>

        <Route path="/signUp" element={<SignUp />} />
        <Route path='/' element={<Login />} />
        <Route path='/verifyOTP' element={<VerifyOtp />} />
        <Route element={<Layout />}>
          <Route path="/dashboard" element={<DashBoard />} />
          
          <Route path="/userList" element={<Userlist />} />
          <Route path="/viewUser/:id" element={<ViewUser />} />
          <Route path="/updateUser/:id" element={<UpdateUser />} />

          <Route path="/updateAdmin" element={<UpdateAdmin />} />
          <Route path='/logOut' element={<Logout />} />
          <Route path='/adminPass' element={<UpdatePassword />} />
          
          <Route path='/categoryList' element={<Category />} />
          <Route path='/viewCategory/:id' element={<ViewCategory />} />
          <Route path='/updateCategory/:id' element={<UpdateCategory />} />
          <Route path='/addCategory' element={<AddCategory />} />

          <Route path='/equipmentList' element={<EquipmentList />} />
          <Route path='/addEquipment' element={<AddEquipment />} />
          <Route path='/viewEquipment/:id' element={<ViewEquipment />} />
          <Route path='/updateEquipment/:id' element={<UpdateEquipment />} />
          
          <Route path='/promoCodeList' element={<PromoCodeList />} />
          <Route path='/updatePromo/:id' element={<UpdatePromoCode />} />
          <Route path='/addPromo' element={<AddPromo />} />

          <Route path='/bookingList' element={<BookingList />} />
          <Route path='/viewBooking/:id' element={<ViewBooking />} />

          <Route path='/privacy' element={<Privacy />} />
          <Route path='/terms' element={<Terms />} />
          <Route path='/aboutUs' element={<AboutUs />} />
          <Route path='/contactList' element={<ContactList />} />
          <Route path='/viewContact/:id' element={<ViewContact />} />

          <Route path='/newsList' element={<NewsList />} />
          <Route path='/viewNews/:id' element={<ViewNews />} />
          <Route path='/addNews' element={<AddNews />} />
          <Route path='/updateNews/:id' element={<UpdateNews />} />

          <Route path='/faqList' element={<FaqList />} />
          <Route path='/viewFaq/:id' element={<ViewFaq />} />
          <Route path='/updateFaq/:id' element={<UpdateFaq />} />
          <Route path='/addFaq' element={<AddFaq />} />

          <Route path='/ratingList' element={<RatingList />} />
          <Route path='/viewRating/:id' element={<ViewRating />} />
        </Route>

      </Routes>
    </Router>

  )
}
export default App;