/**
 * Shriram Gul - Backend API Server
 * Simple Express server for handling orders and inquiries
 */

const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Data file paths
const ORDERS_FILE = path.join(__dirname, 'data', 'orders.json');
const INQUIRIES_FILE = path.join(__dirname, 'data', 'inquiries.json');

// Ensure data directory exists
const dataDir = path.join(__dirname, 'data');
if (!fs.existsSync(dataDir)) {
  fs.mkdirSync(dataDir, { recursive: true });
}

// Initialize data files if they don't exist
function initializeDataFile(filePath) {
  if (!fs.existsSync(filePath)) {
    fs.writeFileSync(filePath, JSON.stringify([], null, 2));
  }
}

initializeDataFile(ORDERS_FILE);
initializeDataFile(INQUIRIES_FILE);

// Helper functions
function readData(filePath) {
  try {
    const data = fs.readFileSync(filePath, 'utf8');
    return JSON.parse(data);
  } catch (error) {
    return [];
  }
}

function writeData(filePath, data) {
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2));
}

function generateOrderId() {
  const timestamp = Date.now().toString(36);
  const random = Math.random().toString(36).substring(2, 6);
  return `SG-${timestamp}-${random}`.toUpperCase();
}

// ============ API Routes ============

// Health check
app.get('/api/health', (req, res) => {
  res.json({ 
    status: 'ok', 
    message: 'Shriram Gul API is running',
    timestamp: new Date().toISOString()
  });
});

// Get business info
app.get('/api/business', (req, res) => {
  res.json({
    name: 'Shriram Gul',
    tagline: 'Organic Jaggery | श्रीराम गूळ',
    owner: 'Pralhad Dashrath Nikam',
    location: {
      village: 'Mathachiwadi',
      taluka: 'Phaltan',
      district: 'Satara',
      state: 'Maharashtra',
      country: 'India'
    },
    contact: {
      phone: '+91 9730969545',
      whatsapp: '919730969545',
      timings: '9:00 AM - 8:00 PM'
    },
    social: {
      facebook: '#',
      instagram: 'https://www.instagram.com/',
      youtube: 'https://www.youtube.com/'
    }
  });
});

// Get products
app.get('/api/products', (req, res) => {
  const products = [
    {
      id: 'jaggery-blocks',
      name: 'Organic Jaggery Blocks',
      description: 'Classic Gur blocks with rich aroma and deep caramel notes.',
      features: [
        'Best for tea, sweets, daily use',
        'Neat breakable pieces',
        'No chemicals or bleaching'
      ],
      variants: [
        { weight: '500g', price: 45 },
        { weight: '1kg', price: 80 },
        { weight: '5kg', price: 375 }
      ],
      image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=300&fit=crop',
      inStock: true
    },
    {
      id: 'jaggery-powder',
      name: 'Organic Jaggery Powder',
      description: 'Easy to mix. Ideal for coffee, baking, and quick recipes.',
      features: [
        'Fine granules',
        'Sealed freshness pack',
        'Quick dissolve'
      ],
      variants: [
        { weight: '250g', price: 30 },
        { weight: '500g', price: 55 },
        { weight: '1kg', price: 100 }
      ],
      image: 'https://images.unsplash.com/photo-1606913084603-3e7702b01627?w=400&h=300&fit=crop',
      inStock: true
    },
    {
      id: 'gift-pack',
      name: 'Gift Packs / Bulk',
      description: 'Festive gifting, corporate packs, and bulk orders on request.',
      features: [
        'Custom labeling options',
        'Wholesale support',
        'Special Diwali packs'
      ],
      variants: [
        { weight: 'Custom', price: null }
      ],
      image: 'https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=400&h=300&fit=crop',
      inStock: true
    }
  ];
  
  res.json(products);
});

// Create new order
app.post('/api/orders', (req, res) => {
  try {
    const { name, phone, city, pincode, product, quantity, notes } = req.body;
    
    // Validation
    if (!name || !phone || !city) {
      return res.status(400).json({ 
        error: 'Missing required fields: name, phone, and city are required' 
      });
    }
    
    const orders = readData(ORDERS_FILE);
    
    const newOrder = {
      orderId: generateOrderId(),
      name,
      phone,
      city,
      pincode: pincode || '',
      product: product || 'Not specified',
      quantity: quantity || 'Not specified',
      notes: notes || '',
      status: 'pending',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    
    orders.push(newOrder);
    writeData(ORDERS_FILE, orders);
    
    res.status(201).json({
      success: true,
      message: 'Order placed successfully! We will contact you shortly.',
      order: newOrder
    });
    
  } catch (error) {
    console.error('Error creating order:', error);
    res.status(500).json({ error: 'Failed to create order' });
  }
});

// Get all orders (admin)
app.get('/api/orders', (req, res) => {
  try {
    const orders = readData(ORDERS_FILE);
    res.json(orders);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch orders' });
  }
});

// Get single order by ID
app.get('/api/orders/:orderId', (req, res) => {
  try {
    const orders = readData(ORDERS_FILE);
    const order = orders.find(o => o.orderId === req.params.orderId);
    
    if (!order) {
      return res.status(404).json({ error: 'Order not found' });
    }
    
    res.json(order);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch order' });
  }
});

// Update order status
app.patch('/api/orders/:orderId', (req, res) => {
  try {
    const { status } = req.body;
    const validStatuses = ['pending', 'confirmed', 'processing', 'shipped', 'delivered', 'cancelled'];
    
    if (status && !validStatuses.includes(status)) {
      return res.status(400).json({ 
        error: `Invalid status. Valid values: ${validStatuses.join(', ')}` 
      });
    }
    
    const orders = readData(ORDERS_FILE);
    const orderIndex = orders.findIndex(o => o.orderId === req.params.orderId);
    
    if (orderIndex === -1) {
      return res.status(404).json({ error: 'Order not found' });
    }
    
    orders[orderIndex] = {
      ...orders[orderIndex],
      ...req.body,
      updatedAt: new Date().toISOString()
    };
    
    writeData(ORDERS_FILE, orders);
    
    res.json({
      success: true,
      message: 'Order updated successfully',
      order: orders[orderIndex]
    });
    
  } catch (error) {
    res.status(500).json({ error: 'Failed to update order' });
  }
});

// Create inquiry/contact message
app.post('/api/inquiries', (req, res) => {
  try {
    const { name, email, phone, subject, message } = req.body;
    
    if (!name || !message) {
      return res.status(400).json({ 
        error: 'Missing required fields: name and message are required' 
      });
    }
    
    const inquiries = readData(INQUIRIES_FILE);
    
    const newInquiry = {
      id: Date.now().toString(),
      name,
      email: email || '',
      phone: phone || '',
      subject: subject || 'General Inquiry',
      message,
      status: 'new',
      createdAt: new Date().toISOString()
    };
    
    inquiries.push(newInquiry);
    writeData(INQUIRIES_FILE, inquiries);
    
    res.status(201).json({
      success: true,
      message: 'Thank you for your message! We will get back to you soon.',
      inquiry: newInquiry
    });
    
  } catch (error) {
    console.error('Error creating inquiry:', error);
    res.status(500).json({ error: 'Failed to submit inquiry' });
  }
});

// Get all inquiries (admin)
app.get('/api/inquiries', (req, res) => {
  try {
    const inquiries = readData(INQUIRIES_FILE);
    res.json(inquiries);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch inquiries' });
  }
});

// Get order statistics (admin dashboard)
app.get('/api/stats', (req, res) => {
  try {
    const orders = readData(ORDERS_FILE);
    const inquiries = readData(INQUIRIES_FILE);
    
    const stats = {
      totalOrders: orders.length,
      pendingOrders: orders.filter(o => o.status === 'pending').length,
      confirmedOrders: orders.filter(o => o.status === 'confirmed').length,
      deliveredOrders: orders.filter(o => o.status === 'delivered').length,
      totalInquiries: inquiries.length,
      newInquiries: inquiries.filter(i => i.status === 'new').length
    };
    
    res.json(stats);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch statistics' });
  }
});

// Serve static files from parent directory (optional - for combined hosting)
app.use(express.static(path.join(__dirname, '..')));

// 404 handler
app.use((req, res) => {
  res.status(404).json({ error: 'Endpoint not found' });
});

// Error handler
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Something went wrong!' });
});

// Start server
app.listen(PORT, () => {
  console.log(`
╔════════════════════════════════════════════════════════╗
║                                                        ║
║   🍯 Shriram Gul - Backend API Server                  ║
║   ══════════════════════════════════                   ║
║                                                        ║
║   Server running on: http://localhost:${PORT}            ║
║                                                        ║
║   API Endpoints:                                       ║
║   ─────────────                                        ║
║   GET  /api/health      - Health check                 ║
║   GET  /api/business    - Business info                ║
║   GET  /api/products    - Product list                 ║
║   POST /api/orders      - Create new order             ║
║   GET  /api/orders      - Get all orders               ║
║   GET  /api/orders/:id  - Get single order             ║
║   PATCH /api/orders/:id - Update order                 ║
║   POST /api/inquiries   - Submit inquiry               ║
║   GET  /api/inquiries   - Get all inquiries            ║
║   GET  /api/stats       - Dashboard statistics         ║
║                                                        ║
╚════════════════════════════════════════════════════════╝
  `);
});

module.exports = app;
