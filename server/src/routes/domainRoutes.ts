import { Router } from 'express';
import { 
  getServices, createService, 
  getProducts, 
  getBookings, createBooking, 
  getWishlist, addToWishlist 
} from '../controllers/domainController';
import { authenticateToken } from '../middleware/auth';

const router = Router();

// Public routes
router.get('/services', getServices);
router.get('/products', getProducts);

// Protected routes
router.post('/services', authenticateToken, createService);
router.get('/bookings', authenticateToken, getBookings);
router.post('/bookings', authenticateToken, createBooking);
router.get('/wishlist', authenticateToken, getWishlist);
router.post('/wishlist', authenticateToken, addToWishlist);

export default router;
