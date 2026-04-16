import{router} from 'express';
import{resgister} from '../controllers/user.controller.js';

const userRouter = router();    
userRouter.post('/register', register);
router.get('/verify', verifyEmail);
router.post('/login', login);
router.post('/forgot-password', forgotPassword);
router.post('/reset-password', resetPassword);  

router.get("/protected", authenticate, (req, res) => {
    res.json({ message: "This is a protected route", user: req.user });
});
router.get("/only-admin", authenticate, authorize(['admin']), (req, res) => {
    res.json({ message: "This is an admin-only route", user: req.user });
});

export default userRouter;   
