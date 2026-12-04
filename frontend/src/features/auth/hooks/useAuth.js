import { useContext, useState } from "react";
import { AuthContext } from "../auth.context";
import { register, login, logout } from "../services/auth.api";

export const useAuth = () => {
  const context = useContext(AuthContext);
  const { user, setUser, loading, setLoading, registrationData, setRegistrationData } = context;
  const [error, setError] = useState("");

  const handleLogin = async ({ email, password }) => {
    setLoading(true);
    setError("");
    try {
      const data = await login({ email, password });
      setUser(data.user);
      return data.user;
    } catch (err) {
      setError(err.response?.data?.message || "Invalid email or password");
      return null;
    } finally {
      setLoading(false);
    }
  };

  const handleRegister = async ({
    username,
    email,
    password,
    age,
    weight,
    height,
    gender,
    activityLevel,
    goal,
  }) => {
    setLoading(true);
    setError("");
    try {
      const data = await register({
        username,
        email,
        password,
        age,
        weight,
        height,
        gender,
        activityLevel,
        goal,
      });
      setUser(data.user);
      return data.user;
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Unable to complete registration. Please check your details or try logging in."
      );
      return null;
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = async () => {
    setLoading(false);
    try {
      const data = await logout();
      setUser(null);
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };


  return { user, loading, error, setError, handleLogin, handleRegister, handleLogout, registrationData, setRegistrationData };
};
