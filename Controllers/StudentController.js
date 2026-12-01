exports.login = async (req, res) => {
    try {
        const email = req.body.email;
        const password = req.body.password;

        // Email check
        const user = await students.findOne({ email: email });

        if (!user) {
            return res.status(401).json({
                message: "Wrong Email"
            });
        }

        // Password check
        const isMatch = await bcrypt.compare(password, user.password);

        if (!isMatch) {
            return res.status(401).json({
                message: "Wrong Password"
            });
        }

        // Login successful
        res.status(200).json({
            message: "Login Successfully",
            user: {
                id: user._id,
                username: user.username,
                email: user.email
            }
        });

    } catch (error) {
        res.status(500).json({
            message: "Login Error",
            error: error.message
        });
    }
};
