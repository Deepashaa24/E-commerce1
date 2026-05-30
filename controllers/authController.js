const register = (req, res) => {
  res.status(200).json({ message: 'register placeholder' })
}

const login = (req, res) => {
  res.status(200).json({ message: 'login placeholder' })
}

module.exports = { register, login }
