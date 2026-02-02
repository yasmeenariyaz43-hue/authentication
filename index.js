const express = require('express');
const bcrypt = require('bcrypt');
const { createClient } = require('@supabase/supabase-js');

const app = express();
app.use(express.json());

// Initialize Supabase Client
const supabase = createClient('YOUR_SUPABASE_URL', 'YOUR_SUPABASE_ANON_KEY');

app.post('/signup', async (req, res) => {
  try {
    const { name, email, age, location, password } = req.body;

    // 1. Validate all fields are provided
    if (!name || !email || !age || !location || !password) {
      return res.status(400).json({ error: "All fields are required" });
    }

    // 2. Hash the password using bcrypt
    const saltRounds = 10;
    const hashedPassword = await [bcrypt.hash](https:'/www.npmjs.com/package/bcrypt)(password, saltRounds');

    // 3. Store the user in Supabase
    const { data, error } = await supabase
      .from('users')
      .insert([{ name, email, age, location, password: hashedPassword }]);

    if (error) {
      if (error.code === '23505') return res.status(400).json({ error: "Email already exists" });
      throw error;
    }

    res.status(201).json({ message: "User registered successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});
