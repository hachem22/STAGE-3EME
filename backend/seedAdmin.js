const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const User = require('./models/User');
const dotenv = require('dotenv');

dotenv.config();

const createAdmin = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);

        let admin = await User.findOne({ email: 'admin@maintenance.com' });
        if (admin) {
            console.log('Admin already exists');
        } else {
            const salt = await bcrypt.genSalt(10);
            const hashedPassword = await bcrypt.hash('admin123', salt);

            admin = new User({
                name: 'System Admin',
                email: 'admin@maintenance.com',
                password: hashedPassword,
                role: 'Admin'
            });

            await admin.save();
            console.log('Admin user created: admin@maintenance.com / admin123');
        }

    } catch (err) {
        console.error(err);
    } finally {
        mongoose.connection.close();
    }
};

createAdmin();
