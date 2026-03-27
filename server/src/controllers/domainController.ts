import { Request, Response } from 'express';
import db from '../database/db';
import { AuthRequest } from '../middleware/auth';

// Services
export const getServices = (req: Request, res: Response) => {
  db.all('SELECT * FROM services', [], (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows);
  });
};

export const createService = (req: Request, res: Response) => {
  const { name, description } = req.body;
  db.run('INSERT INTO services (name, description) VALUES (?, ?)', [name, description], function(err) {
    if (err) return res.status(500).json({ error: err.message });
    res.status(201).json({ id: this.lastID, name, description });
  });
};

// Products
export const getProducts = (req: Request, res: Response) => {
  db.all('SELECT * FROM products', [], (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows);
  });
};

// Bookings
export const getBookings = (req: AuthRequest, res: Response) => {
  const userId = req.user?.id;
  db.all('SELECT * FROM bookings WHERE userId = ?', [userId], (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows);
  });
};

export const createBooking = (req: AuthRequest, res: Response) => {
  const userId = req.user?.id;
  const { serviceId, date } = req.body;
  db.run('INSERT INTO bookings (userId, serviceId, date) VALUES (?, ?, ?)', [userId, serviceId, date], function(err) {
    if (err) return res.status(500).json({ error: err.message });
    res.status(201).json({ id: this.lastID, userId, serviceId, date });
  });
};

// Wishlist
export const getWishlist = (req: AuthRequest, res: Response) => {
  const userId = req.user?.id;
  db.all(`
    SELECT w.id, p.* FROM wishlist w
    JOIN products p ON w.productId = p.id
    WHERE w.userId = ?
  `, [userId], (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows);
  });
};

export const addToWishlist = (req: AuthRequest, res: Response) => {
  const userId = req.user?.id;
  const { productId } = req.body;
  db.run('INSERT INTO wishlist (userId, productId) VALUES (?, ?)', [userId, productId], function(err) {
    if (err) return res.status(500).json({ error: err.message });
    res.status(201).json({ id: this.lastID, userId, productId });
  });
};
