const db = require("../config/db")
const bcrypt = require("bcrypt")
const jwt = require("jsonwebtoken")

// REGISTER USER
exports.registerUser = async (req, res) => {

  try {

    const { username, password } = req.body

    if (!username || !password) {
      return res.status(400).json({
        message: "Username and password are required"
      })
    }

    // Check if user already exists
    db.query(
      "SELECT * FROM users WHERE username = ?",
      [username],
      async (err, result) => {

        if (err) {
          console.error(err)
          return res.status(500).json({
            message: "Database error"
          })
        }

        if (result.length > 0) {
          return res.status(409).json({
            message: "User already exists"
          })
        }

        // Hash password
        const hashedPassword = await bcrypt.hash(password, 10)

        // Insert user
        db.query(
          "INSERT INTO users (username, password) VALUES (?, ?)",
          [username, hashedPassword],
          (err, result) => {

            if (err) {
              console.error(err)
              return res.status(500).json({
                message: "Registration failed"
              })
            }

            res.status(201).json({
              message: "User registered successfully"
            })

          }
        )

      }
    )

  } catch (error) {

    res.status(500).json({
      message: error.message
    })

  }

}



// LOGIN USER
exports.loginUser = (req, res) => {

  const { username, password } = req.body

  if (!username || !password) {
    return res.status(400).json({
      message: "Username and password are required"
    })
  }

  db.query(
    "SELECT * FROM users WHERE username = ?",
    [username],
    async (err, result) => {

      if (err) {
        console.error(err)
        return res.status(500).json({
          message: "Database error"
        })
      }

      // Security: don't reveal whether user exists
      if (result.length === 0) {
        return res.status(401).json({
          message: "Invalid username or password"
        })
      }

      const user = result[0]

      const validPassword = await bcrypt.compare(
        password,
        user.password
      )

      if (!validPassword) {
        return res.status(401).json({
          message: "Invalid username or password"
        })
      }

      // Create JWT
      const token = jwt.sign(
        {
          id: user.id,
          username: user.username
        },
        process.env.JWT_SECRET,
        { expiresIn: "1h" }
      )

      res.json({
        message: "Login successful",
        token,
        user: {
          id: user.id,
          username: user.username
        }
      })

    }
  )

}