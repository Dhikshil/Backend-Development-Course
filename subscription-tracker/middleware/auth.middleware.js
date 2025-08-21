const authorize = async (req, res, next) => {
    try {
        let token;
        if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
            token = req.headers.authorization.split(' ')[1];
        }

        
    } catch (error) {
        res.status(401).json({message: 'unauthorised', error: error.message})
    }
}