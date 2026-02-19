const express = require('express');
const mysql = require('mysql2');
const bodyParser = require('body-parser');
const cors = require('cors');
const multer = require('multer');

const app = express();
const port = 5000;

// Middleware
app.use(cors()); // Allow requests from any origin
app.use(bodyParser.json());

// Multer setup (store file in memory as buffer)
const upload = multer();

// MySQL connection
const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: 'root',
  database: 'restleo'
});

// Connect to MySQL
db.connect((err) => {
  if (err) {
    console.error('MySQL connection error:', err);
    return;
  }
  console.log('Connected to MySQL');
});

// ===== API Endpoints =====

// Create a new user
app.post('/api/users', (req, res) => {
  const { username, password, email, phone_number, aadhar_number, address } = req.body;

  const phoneNum = Number(phone_number);
  const aadharNum = Number(aadhar_number);

  const insertQuery = `
    INSERT INTO register (username, password, email, phone_number, aadhar_number, address)
    VALUES (?, ?, ?, ?, ?, ?)
  `;

  db.query(insertQuery, [username, password, email, phoneNum, aadharNum, address], (err, results) => {
    if (err) {
      console.error('Insert Error:', err);
      return res.status(500).json({ error: 'Failed to create user', details: err });
    }
    res.json({ message: 'User created', id: results.insertId });
  });
});

// User login
app.post('/api/login', (req, res) => {
  const { username, password } = req.body;

  if (!username || !password) {
    return res.status(400).json({ success: false, message: "Username and password are required" });
  }

  const query1 = "SELECT * FROM login WHERE username = ? AND password = ?";
  db.query(query1, [username, password], (err, results) => {
    if (err) {
      console.error("Login error:", err);
      return res.status(500).json({ success: false, message: "Database error", details: err });
    }

    if (results.length === 0) {
      return res.status(401).json({ success: false, message: "Invalid username or password" });
    }

    res.json({ success: true, message: "Login successful" });
  });
});

// Create a product (with image upload)
app.post('/api/create_product', upload.single('image'), (req, res) => {
  const { name, category, price, description,quantity } = req.body;
  const image = req.file ? req.file.buffer : null; // multer stores file as buffer

  const query2 = `
    INSERT INTO products (name, category, price, description, quantity, image)
    VALUES (?, ?, ?, ?, ?,?)
  `;

  db.query(query2, [name, category, price, description,quantity,image], (err, result) => {
    if (err) {
      console.error('Insert Error:', err);
      return res.status(500).json({ error: 'Failed to create product', details: err });
    }
    res.json({ status: 'success', insertedId: result.insertId });
  });
});


app.post('/api/find_product', (req, res) => {
  const { name } = req.body;

  const query = 'SELECT * FROM products WHERE name = ? LIMIT 1';

  db.query(query, [name], (error, result) => {
    if (error) {
      return res.json({ status: 'failed', error: error.message });
    }

    if (result.length > 0) {
      res.json({ status: 'success', product: result[0] });
    } else {
      res.json({ status: 'failed' });
    }
  });
});

app.post('/api/get_product', (req, res) => {
  const { name } = req.body;

  const query = `
    SELECT id, name, category, price, description,quantity ,image 
    FROM products 
    WHERE name = ? 
    LIMIT 1
  `;

  db.query(query, [name], (err, result) => {
    if (err) {
      console.error('Select Error:', err);
      return res.status(500).json({ error: 'Failed to fetch product', details: err });
    }

    if (result.length === 0) {
      return res.json({ status: 'failed', message: 'Product not found' });
    }

    // Convert image buffer to base64 string
    const product = result[0];
    if (product.image) {
      product.image = product.image.toString('base64');
    }

    res.json({ status: 'success', product });
  });
});


// POST /api/update_product
// Updates all fields. If no new image is uploaded, keeps existing image.
app.post('/api/update_product', upload.single('image'), (req, res) => {
  try {
    const { id, name, category, price, description, quantity } = req.body;
    const hasNewImage = !!req.file;
    const image = hasNewImage ? req.file.buffer : null;

    if (!id) {
      return res.status(400).json({ status: "error", message: "Product ID is required" });
    }

    let query;
    let params;

    if (hasNewImage) {
      // Update everything including image
      query = `
        UPDATE products 
        SET name = ?, category = ?, price = ?, description = ?, quantity = ?, image = ?
        WHERE id = ?
      `;
      params = [name, category, price, description, quantity, image, id];
    } else {
      // Update all fields EXCEPT image (preserve previous image)
      query = `
        UPDATE products 
        SET name = ?, category = ?, price = ?, description = ?, quantity = ?
        WHERE id = ?
      `;
      params = [name, category, price, description, quantity, id];
    }

    db.query(query, params, (err, result) => {
      if (err) {
        console.error("Update Error:", err);
        return res.status(500).json({ status: "error", message: "Failed to update product", details: err });
      }

      if (result.affectedRows === 0) {
        return res.status(404).json({ status: "error", message: "Product not found" });
      }

      return res.json({ status: "success", message: "Product updated successfully" });
    });
  } catch (error) {
    console.error("Server Error:", error);
    return res.status(500).json({ status: "error", message: "Unexpected server error" });
  }
});


app.post('/api/delete_product',(req,res)=>{
  try{
    const { id } = req.body;
    if(!id){
      return res.json({ status: 'id missing' });
    }

    const query4 = 'DELETE FROM products WHERE id = ?';
    db.query(query4, [id], (error, result) => {
      if(error){
        return res.json({ status: error });
      }
      if(result.affectedRows > 0){
        res.json({ status: 'success' });
      } else {
        res.json({ status: 'not found' });
      }
    });
  }
  catch(e){
    res.json({ status:'something went wrong' });
  }
});



app.get('/api/get_all_products', (req, res) => {
  const query = `
    SELECT id, name, category, price, description, quantity, image 
    FROM products
  `;

  db.query(query, (err, results) => {
    if (err) {
      console.error('Select Error:', err);
      return res.status(500).json({ error: 'Failed to fetch products', details: err });
    }

    // Convert each image buffer to base64
    const products = results.map(product => {
      if (product.image) {
        product.image = product.image.toString('base64');
      }
      return product;
    });

    res.json({ status: 'success', products });
  });
});




app.post('/api/create_category', upload.single('image'), (req, res) => {
  const { name, description } = req.body;
  const image = req.file ? req.file.buffer : null; // multer stores file as buffer

  const query = `
    INSERT INTO categories (name, description, image)
    VALUES (?, ?, ?)
  `;

  db.query(query, [name, description, image], (err, result) => {
    if (err) {
      console.error('Insert Error:', err);
      return res.status(500).json({ error: 'Failed to create category', details: err });
    }
    res.json({ status: 'success', insertedId: result.insertId });
  });
});



app.post('/api/find_category',(req,res)=>{
  const {name}=req.body;
  const query5='SELECT * FROM categories WHERE name = ? LIMIT 1';
  db.query(query5, [name], (error, result) => {
    if (error) {
      return res.json({ status: 'failed', error: error.message });
    }

    if (result.length > 0) {
      res.json({ status: 'success', product: result[0] });
    } else {
      res.json({ status: 'failed' });
    }
  });
});



app.get('/api/get_all_categories', (req, res) => {
  const query = `
    SELECT id, name, description, image 
    FROM categories
  `;

  db.query(query, (err, results) => {
    if (err) {
      console.error('Select Error:', err);
      return res.status(500).json({ error: 'Failed to fetch categories', details: err });
    }

    // Convert each image buffer to base64
    const products = results.map(product => {
      if (product.image) {
        product.image = product.image.toString('base64');
      }
      return product;
    });

    res.json({ status: 'success', products });
  });
});



app.post('/api/get_category', (req, res) => {
  const { name } = req.body;

  const query = `
    SELECT id, name, description,image 
    FROM categories
    WHERE name = ? 
    LIMIT 1
  `;

  db.query(query, [name], (err, result) => {
    if (err) {
      console.error('Select Error:', err);
      return res.status(500).json({ error: 'Failed to fetch category', details: err });
    }

    if (result.length === 0) {
      return res.json({ status: 'failed', message: 'Category not found' });
    }

    // Convert image buffer to base64 string
    const category = result[0];
    if (category.image) {
      category.image = category.image.toString('base64');
    }

    res.json({ status: 'success', category });
  });
});



app.post('/api/delete_category',(req,res)=>{
  try{
    const { id } = req.body;
    if(!id){
      return res.json({ status: 'id missing' });
    }

    const query4 = 'DELETE FROM categories WHERE id = ?';
    db.query(query4, [id], (error, result) => {
      if(error){
        return res.json({ status: error });
      }
      if(result.affectedRows > 0){
        res.json({ status: 'success' });
      } else {
        res.json({ status: 'not found' });
      }
    });
  }
  catch(e){
    res.json({ status:'something went wrong' });
  }
});




app.post('/api/update_category', upload.single('image'), (req, res) => {
  try {
    const { id, name, description } = req.body;
    const hasNewImage = !!req.file;
    const image = hasNewImage ? req.file.buffer : null;

    if (!id) {
      return res.status(400).json({ status: "error", message: "Category ID is required" });
    }

    let query;
    let params;

    if (hasNewImage) {
      // Update everything including image
      query = `
        UPDATE categories 
        SET name = ?, description = ?,image = ?
        WHERE id = ?
      `;
      params = [name, description, image, id];
    } else {
      // Update all fields EXCEPT image (preserve previous image)
      query = `
        UPDATE categories 
        SET name = ?, description = ?
        WHERE id = ?
      `;
      params = [name, description, id];
    }

    db.query(query, params, (err, result) => {
      if (err) {
        console.error("Update Error:", err);
        return res.status(500).json({ status: "error", message: "Failed to update category", details: err });
      }

      if (result.affectedRows === 0) {
        return res.status(404).json({ status: "error", message: "Category not found" });
      }

      return res.json({ status: "success", message: "Category updated successfully" });
    });
  } catch (error) {
    console.error("Server Error:", error);
    return res.status(500).json({ status: "error", message: "Unexpected server error" });
  }
});


app.get('/api/get_category_names',(req,res)=>{
  const query6='select name from categories;';
  db.query(query6,(error,result)=>{
    if(error){
      res.json({status:'failed'});
    }
    else{
      res.json({status:'success',result});
    }
  })
})




app.post(
  "/api/register",
  upload.fields([{ name: "image1" }, { name: "image2" }]),
  (req, res) => {
    const {
      business_name,
      business_type,
      address,
      area_locality,
      pincode,
      owner_name,
      contact_number,
      aadhar_number,
      email,  // 👈 new field
    } = req.body;

    // Use buffer directly for BLOB
    const image1 = req.files["image1"] ? req.files["image1"][0].buffer : null;
    const image2 = req.files["image2"] ? req.files["image2"][0].buffer : null;

    const sql = `
      INSERT INTO registration
      (business_name, business_type, address, area_locality, pincode, image1, image2, owner_name, contact_number, aadhar_number, email)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `;

    db.query(
      sql,
      [
        business_name,
        business_type,
        address,
        area_locality,
        pincode,
        image1,
        image2,
        owner_name,
        contact_number,
        aadhar_number || null,
        email,
      ],
      (err, result) => {
        if (err) {
          console.error("Error inserting:", err);
          return res.status(500).json({ status: "error", message: "DB error" });
        }
        res.json({ status: "success", id: result.insertId });
      }
    );
  }
);


//get products by category
app.post('/api/get_products_by_category', (req, res) => {
  const {category_name}=req.body;
  const query = `
    SELECT id, name, category, price, description, quantity, image 
    FROM products where category=?
  `;
  let params = [category_name]
  db.query(query,params ,(err, results) => {
    if (err) {
      console.error('Select Error:', err);
      return res.status(500).json({ error: 'Failed to fetch products', details: err });
    }

    // Convert each image buffer to base64
    const products = results.map(product => {
      if (product.image) {
        product.image = product.image.toString('base64');
      }
      return product;
    });

    res.json({ status: 'success', products });
  });
});

// user details
app.get('/api/get_user_list',(req,res)=>{
  const query='select owner_name,contact_number,business_name from registration;';
  db.query(query,(error,result)=>{
    if(error){
      res.json({status:'failed'});
    }
    else{
      res.json({status:'success',result});
    }
  })
})

app.post("/api/delete_user", (req, res) => {
  const { user } = req.body; // matches React body
  const query = "DELETE FROM registration WHERE owner_name = ?";
  const params = [user];

  db.query(query, params, (err, result) => {
    if (err) {
      console.error(err);
      res.json({ status: "failed" });
    } else if (result.affectedRows === 0) {
      // no user deleted
      res.json({ status: "failed" });
    } else {
      res.json({ status: "success" });
    }
  });
});


// Start server
app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});
