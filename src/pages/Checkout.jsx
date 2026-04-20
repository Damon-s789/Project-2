import { useCart } from '../hooks/useCart';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { toast } from 'react-toastify';
import './Checkout.css';

const schema = yup.object().shape({
  firstName: yup.string().required('First name is required'),
  lastName: yup.string().required('Last name is required'),
  email: yup.string().email('Invalid email').required('Email is required'),
  address: yup.string().required('Address is required'),
  city: yup.string().required('City is required'),
  zip: yup.string().required('Zip code is required'),
  cardNumber: yup.string()
    .matches(/^[0-9]{16}$/, 'Card number must be 16 digits')
    .required('Card number is required'),
  expiry: yup.string()
    .matches(/^(0[1-9]|1[0-2])\/?([0-9]{4}|[0-9]{2})$/, 'Expiry must be MM/YY')
    .required('Expiry date is required'),
  cvv: yup.string()
    .matches(/^[0-9]{3,4}$/, 'CVV must be 3 or 4 digits')
    .required('CVV is required'),
});

const Checkout = () => {
  const { cartItems, cartTotal, clearCart } = useCart();
  const navigate = useNavigate();

  const taxRate = 0.08;
  const tax = cartTotal * taxRate;
  const grandTotal = cartTotal + tax;

  const { register, handleSubmit, formState: { errors } } = useForm({
    resolver: yupResolver(schema)
  });

  const onSubmit = (data) => {
    // Mock checkout api call
    setTimeout(() => {
      clearCart();
      toast.success('Order placed successfully!');
      navigate('/');
    }, 1500);
  };

  if (cartItems.length === 0) {
    return (
      <div className="container page-container empty-state">
        <h2>Your cart is empty</h2>
        <Link to="/products" className="btn btn-primary" style={{ marginTop: '1rem' }}>Return to Shop</Link>
      </div>
    );
  }

  return (
    <motion.div 
      className="container page-container"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
    >
      <h1 className="title main-title" style={{ marginBottom: '2rem' }}>Checkout</h1>
      
      <div className="checkout-layout">
        <div className="checkout-form-section glass">
          <h2 className="section-title">Billing & Shipping</h2>
          <form onSubmit={handleSubmit(onSubmit)} className="checkout-form" id="checkout-form">
            <div className="form-row">
              <div className="form-group">
                <label>First Name</label>
                <input {...register("firstName")} className="input-field" />
                <p className="error-msg">{errors.firstName?.message}</p>
              </div>
              <div className="form-group">
                <label>Last Name</label>
                <input {...register("lastName")} className="input-field" />
                <p className="error-msg">{errors.lastName?.message}</p>
              </div>
            </div>
            
            <div className="form-group">
              <label>Email</label>
              <input {...register("email")} className="input-field" />
              <p className="error-msg">{errors.email?.message}</p>
            </div>
            
            <div className="form-group">
              <label>Street Address</label>
              <input {...register("address")} className="input-field" />
              <p className="error-msg">{errors.address?.message}</p>
            </div>
            
            <div className="form-row">
              <div className="form-group">
                <label>City</label>
                <input {...register("city")} className="input-field" />
                <p className="error-msg">{errors.city?.message}</p>
              </div>
              <div className="form-group">
                <label>ZIP / Postal Code</label>
                <input {...register("zip")} className="input-field" />
                <p className="error-msg">{errors.zip?.message}</p>
              </div>
            </div>

            <h2 className="section-title" style={{ marginTop: '2rem' }}>Payment Information</h2>
            <div className="form-group">
              <label>Card Number</label>
              <input {...register("cardNumber")} className="input-field" placeholder="0000 0000 0000 0000" />
              <p className="error-msg">{errors.cardNumber?.message}</p>
            </div>
            
            <div className="form-row">
              <div className="form-group">
                <label>Expiry Date (MM/YY)</label>
                <input {...register("expiry")} className="input-field" placeholder="12/25" />
                <p className="error-msg">{errors.expiry?.message}</p>
              </div>
              <div className="form-group">
                <label>CVV</label>
                <input {...register("cvv")} className="input-field" placeholder="123" />
                <p className="error-msg">{errors.cvv?.message}</p>
              </div>
            </div>
          </form>
        </div>

        <div className="checkout-summary-section">
          <div className="cart-summary glass">
            <h3 className="summary-title">Order Summary</h3>
            <div className="checkout-items">
              {cartItems.map((item) => (
                <div key={item.id} className="checkout-item-row">
                  <span className="checkout-item-name">{item.title} x {item.quantity}</span>
                  <span className="checkout-item-price">${(item.price * item.quantity).toFixed(2)}</span>
                </div>
              ))}
            </div>
            
            <div className="summary-divider"></div>
            
            <div className="summary-row">
              <span className="summary-label">Subtotal</span>
              <span className="summary-value">${cartTotal.toFixed(2)}</span>
            </div>
            <div className="summary-row">
              <span className="summary-label">Estimated Tax (8%)</span>
              <span className="summary-value">${tax.toFixed(2)}</span>
            </div>
            
            <div className="summary-divider"></div>
            
            <div className="summary-row total-row">
              <span className="summary-label">Total</span>
              <span className="summary-value">${grandTotal.toFixed(2)}</span>
            </div>
            
            <button type="submit" form="checkout-form" className="btn btn-primary checkout-btn">
              Place Order
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default Checkout;
