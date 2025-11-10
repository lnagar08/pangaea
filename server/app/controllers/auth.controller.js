const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const dbService = require('../config/db.service');
const { STRING } = require('sequelize');
exports.auth = async (req, res) => {
    const { email, password } = req.body;
    try {
        
        const user = await dbService.findUserByEmail(email);
        if (user.length > 0) {
            const userData = user[0];
            const match = bcrypt.compareSync(password, userData.password);
            if (match) {
                    const token = jwt.sign(
                        { email: userData.email, id: userData.id },
                        process.env.SECRET_KEY, // Use a strong secret key from .env
                        { expiresIn: '1h' }
                    );
                    return res.status(200).json({message: 'User signed in!', token: token });
                } else {
                    return res.status(400).json({ error: 'Password does not match.' });
                }
            
        }else{
            return res.status(400).json({ error: 'Incorrect details' });
        }
    } catch (err) {
        //console.error(err);
        res.status(500).json({ error: 'Database error occurred while signing in!' });
    }
};