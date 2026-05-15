const logoutController = {};

logoutController.Logout = async (req,res) => {
    res.clearCookie("authCookie");

    return res.status(200).json({message:"Sesion cerrada"});
};

export default logoutController;