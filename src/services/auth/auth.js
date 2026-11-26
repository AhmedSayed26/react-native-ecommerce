import client from "../../api/client";

const AuthServices = {
  /*
   * This function is used to login
   * method : POST
   * body : email, password
   **/
  async SignIn(data) {
    const response = await client.post("/auth/signin", data);
    return response.data;
  },

  /*
   * This function is used to register
   * method : POST
   * body : name, email, phone , password , rePassword
   **/

  async SignUp(data) {
    const response = await client.post("/auth/signup", data);
    return response.data;
  },

  /*
   * This function is used to forget password
   * method : POST
   * body : email
   **/

  async ForgetPassword(data) {
    const response = await client.post("/auth/forgotPasswords", data);
    return response.data;
  },

  /*
   * This function is used to enter otp
   * method : POST
   * body : otp
   **/

  async VerifyResetCode(data) {
    const response = await client.post("/auth/verifyResetCode", data);
    return response.data;
  },

  /*
   * This function is used to change password
   * method : PUT
   * headers : token
   * body : currentPassword, password, rePassword
   **/

  async ChangeMyPassword(data) {
    const response = await client.put("/auth/changeMyPassword", data);
    return response.data;
  },

  /*
   * This function is used to reset password
   * method : PUT
   * body : Email, newPassword
   **/

  async ResetPassword(data) {
    const response = await client.put("/auth/resetPassword", data);
    return response.data;
  },

  /*
   * This function is used to update user
   * method : PUT
   * headers : token
   * body : name, email, phone
   **/

  async UpdateUser(data) {
    const response = await client.put("/auth/updateMe/", data);
    return response.data;
  },

  /*
   * This function is used to verify token
   * method : GET
   * headers : token
   **/

  async VerifyToken() {
    const response = await client.get("/auth/verifyToken");
    return response.data;
  },

  /*
   * This function is used to get all users
   * method : GET
   * headers : token
   **/

  async GetAllUsers() {
    const response = await client.get("/users");
    return response.data;
  },
};

export default AuthServices;
