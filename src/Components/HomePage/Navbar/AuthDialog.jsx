import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Cookies from "js-cookie";
import "../../../App.css";
import { useTheme, useMediaQuery } from "@mui/material";
import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Slide,
  Box,
  TextField,
  Typography,
  IconButton,
  InputAdornment,
  Checkbox,
  FormControlLabel,
  CircularProgress,
  Alert,
} from "@mui/material";
import { Close, Visibility, VisibilityOff, ArrowBack } from "@mui/icons-material";

const Transition = React.forwardRef(function Transition(props, ref) {
  return <Slide direction="up" ref={ref} {...props} />;
});

const AuthDialog = ({ open, handleClose, dialogType, setDialogType }) => {
  const [email, setEmail] = useState("");
  const [fullName, setFullName] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState({});
  const [forgotPasswordStep, setForgotPasswordStep] = useState(0);
  const [resetEmail, setResetEmail] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const theme = useTheme();
  const fullScreen = useMediaQuery(theme.breakpoints.down("sm"));
  const navigate = useNavigate();

  const handleClickShowPassword = () => setShowPassword((prev) => !prev);

  // Save user to localStorage
  const saveUser = (user) => {
    localStorage.setItem("user", JSON.stringify(user));
  };

  // Get user from localStorage
  const getUser = () => {
    const user = localStorage.getItem("user");
    return user ? JSON.parse(user) : null;
  };

  // Handle login
  const handleLogin = (e) => {
    e.preventDefault();
    setIsLoading(true);
    
    // Reset errors
    setErrors({});
    
    // Basic validation
    if (!email || !password) {
      setErrors({ general: "Email and password are required" });
      setIsLoading(false);
      return;
    }
    
    setTimeout(() => {
      setIsLoading(false);
      const user = getUser();
      
      if (user && user.email === email && user.password === password) {
        Cookies.set("authToken", email, { expires: rememberMe ? 7 : 1 });
        navigate("/dashboard");
        handleClose();
      } else {
        setErrors({ general: "Invalid email or password" });
      }
    }, 1000);
  };

  // Handle signup
  const handleSignup = (e) => {
    e.preventDefault();
    setIsLoading(true);
    
    // Reset errors
    setErrors({});
    
    // Basic validation
    if (!fullName || !email || !password) {
      setErrors({ general: "All fields are required" });
      setIsLoading(false);
      return;
    }
    
    // Password validation
    if (password.length < 6) {
      setErrors({ general: "Password must be at least 6 characters long" });
      setIsLoading(false);
      return;
    }
    
    setTimeout(() => {
      setIsLoading(false);
      const user = { fullName, email, password };
      saveUser(user);
      Cookies.set("authToken", email, { expires: 7 });
      navigate("/dashboard");
      handleClose();
    }, 1000);
  };

  // Handle password reset request
  const handlePasswordResetRequest = () => {
    setErrors({});
    
    if (!resetEmail) {
      setErrors({ general: "Email is required" });
      return;
    }
    
    const user = getUser();
    if (user && user.email === resetEmail) {
      setForgotPasswordStep(2);
    } else {
      setErrors({ general: "Email not found" });
    }
  };

  // Handle password reset
  const handlePasswordReset = () => {
    setErrors({});
    
    if (!newPassword || !confirmPassword) {
      setErrors({ general: "Both password fields are required" });
      return;
    }
    
    if (newPassword.length < 6) {
      setErrors({ general: "Password must be at least 6 characters long" });
      return;
    }
    
    if (newPassword !== confirmPassword) {
      setErrors({ general: "Passwords do not match" });
      return;
    }
    
    const user = getUser();
    if (user && user.email === resetEmail) {
      const updatedUser = { ...user, password: newPassword };
      saveUser(updatedUser);
      alert("Password reset successful!");
      setForgotPasswordStep(0);
      setResetEmail("");
      setNewPassword("");
      setConfirmPassword("");
      handleClose();
    } else {
      setErrors({ general: "Error resetting password" });
    }
  };

  return (
    <Dialog
      open={open}
      onClose={handleClose}
      TransitionComponent={Transition}
      maxWidth="xs"
      fullWidth
      fullScreen={fullScreen}
      PaperProps={{
        sx: {
          borderRadius: "20px",
          width: { xs: "90%", sm: "400px" },
          margin: { xs: "10px", sm: "20px" },
          background: "linear-gradient(135deg, #ffffff 0%, #f8fafc 100%)",
          boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.25)",
          overflow: "hidden",
        },
      }}
    >
      {/* Forgot Password Flow */}
      {forgotPasswordStep > 0 ? (
        <>
          {forgotPasswordStep === 1 ? (
            <>
              <DialogTitle
                sx={{
                  textAlign: "center",
                  fontWeight: "800",
                  fontSize: { xs: "1.5rem", sm: "1.8rem" },
                  padding: { xs: "20px 20px 5px", sm: "32px 32px 8px" },
                  position: "relative",
                  background: "linear-gradient(135deg, #7e22ce 0%, #3b82f6 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
              >
                Reset Password
                <IconButton
                  onClick={() => setForgotPasswordStep(0)}
                  sx={{
                    position: "absolute",
                    right: 16,
                    top: 16,
                    color: "#64748b",
                    "&:hover": {
                      backgroundColor: "rgba(99, 102, 241, 0.1)",
                      color: "#6366f1",
                    },
                  }}
                >
                  <ArrowBack />
                </IconButton>
              </DialogTitle>

              <Typography
                variant="body2"
                sx={{
                  textAlign: "center",
                  color: "#64748b",
                  padding: { xs: "0 20px 15px", sm: "0 32px 24px" },
                  fontSize: "0.9rem",
                }}
              >
                Enter your email to receive a reset link
              </Typography>

              <DialogContent sx={{ padding: { xs: "0 20px", sm: "0 32px" } }}>
                {errors.general && (
                  <Alert
                    severity="error"
                    sx={{
                      marginBottom: 2,
                      borderRadius: "12px",
                    }}
                  >
                    {errors.general}
                  </Alert>
                )}
                
                <Box margin="10px 0" display="flex" flexDirection="column" gap={2}>
                  <TextField
                    label="Email"
                    type="email"
                    fullWidth
                    value={resetEmail}
                    onChange={(e) => setResetEmail(e.target.value)}
                    sx={{
                      "& .MuiOutlinedInput-root": {
                        borderRadius: "12px",
                        backgroundColor: "white",
                        boxShadow: "0 1px 3px rgba(0, 0, 0, 0.05)",
                        "&.Mui-focused fieldset": {
                          borderColor: "#6366f1",
                          boxShadow: "0 0 0 4px rgba(99, 102, 241, 0.1)",
                        },
                      },
                    }}
                  />
                </Box>
              </DialogContent>

              <DialogActions
                sx={{
                  display: "flex",
                  flexDirection: "column",
                  gap: 1,
                  padding: { xs: "0 20px 20px", sm: "0 32px 32px" },
                }}
              >
                <Button
                  variant="contained"
                  fullWidth
                  onClick={handlePasswordResetRequest}
                  sx={{
                    borderRadius: "12px",
                    padding: "12px 16px",
                    background: "linear-gradient(135deg, #7e22ce 0%, #6366f1 100%)",
                    fontWeight: "600",
                    textTransform: "none",
                  }}
                >
                  Send Reset Link
                </Button>
              </DialogActions>
            </>
          ) : (
            <>
              <DialogTitle
                sx={{
                  textAlign: "center",
                  fontWeight: "800",
                  fontSize: { xs: "1.5rem", sm: "1.8rem" },
                  padding: { xs: "20px 20px 5px", sm: "32px 32px 8px" },
                  position: "relative",
                  background: "linear-gradient(135deg, #7e22ce 0%, #3b82f6 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
              >
                Set New Password
                <IconButton
                  onClick={() => setForgotPasswordStep(1)}
                  sx={{
                    position: "absolute",
                    right: 16,
                    top: 16,
                    color: "#64748b",
                    "&:hover": {
                      backgroundColor: "rgba(99, 102, 241, 0.1)",
                      color: "#6366f1",
                    },
                  }}
                >
                  <ArrowBack />
                </IconButton>
              </DialogTitle>
              
              <Typography
                variant="body2"
                sx={{
                  textAlign: "center",
                  color: "#64748b",
                  padding: { xs: "0 20px 15px", sm: "0 32px 24px" },
                  fontSize: "0.9rem",
                }}
              >
                Enter your new password
              </Typography>

              <DialogContent sx={{ padding: { xs: "0 20px", sm: "0 32px" } }}>
                {errors.general && (
                  <Alert
                    severity="error"
                    sx={{
                      marginBottom: 2,
                      borderRadius: "12px",
                    }}
                  >
                    {errors.general}
                  </Alert>
                )}
                
                <Box margin="13px" display="flex" flexDirection="column" gap={2}>
                  <TextField
                    label="New Password"
                    type={showPassword ? "text" : "password"}
                    fullWidth
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    InputProps={{
                      endAdornment: (
                        <InputAdornment position="end">
                          <IconButton
                            onClick={() => setShowPassword(!showPassword)}
                            edge="end"
                            sx={{ color: "#64748b" }}
                          >
                            {showPassword ? <VisibilityOff /> : <Visibility />}
                          </IconButton>
                        </InputAdornment>
                      ),
                    }}
                    sx={{
                      "& .MuiOutlinedInput-root": {
                        borderRadius: "12px",
                        backgroundColor: "white",
                        boxShadow: "0 1px 3px rgba(0, 0, 0, 0.05)",
                        "&.Mui-focused fieldset": {
                          borderColor: "#6366f1",
                          boxShadow: "0 0 0 4px rgba(99, 102, 241, 0.1)",
                        },
                      },
                    }}
                  />
                  
                  <TextField
                    label="Confirm New Password"
                    type={showPassword ? "text" : "password"}
                    fullWidth
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    sx={{
                      "& .MuiOutlinedInput-root": {
                        borderRadius: "12px",
                        backgroundColor: "white",
                        boxShadow: "0 1px 3px rgba(0, 0, 0, 0.05)",
                        "&.Mui-focused fieldset": {
                          borderColor: "#6366f1",
                          boxShadow: "0 0 0 4px rgba(99, 102, 241, 0.1)",
                        },
                      },
                    }}
                  />
                </Box>
              </DialogContent>

              <DialogActions
                sx={{
                  display: "flex",
                  flexDirection: "column",
                  gap: 1,
                  padding: { xs: "0 20px 20px", sm: "0 32px 32px" },
                }}
              >
                <Button
                  onClick={handlePasswordReset}
                  variant="contained"
                  fullWidth
                  sx={{
                    borderRadius: "12px",
                    padding: "12px 16px",
                    background: "linear-gradient(135deg, #7e22ce 0%, #6366f1 100%)",
                    fontWeight: "600",
                    textTransform: "none",
                  }}
                >
                  Reset Password
                </Button>
              </DialogActions>
            </>
          )}
        </>
      ) : dialogType === "login" ? (
        <>
          <DialogTitle
            sx={{
              textAlign: "center",
              fontWeight: "800",
              fontSize: { xs: "1.5rem", sm: "1.8rem" },
              padding: { xs: "20px 20px 5px", sm: "32px 32px 8px" },
              position: "relative",
              background: "linear-gradient(135deg, #7e22ce 0%, #3b82f6 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            Welcome Back
            <IconButton
              onClick={handleClose}
              sx={{
                position: "absolute",
                right: 16,
                top: 16,
                color: "#64748b",
                "&:hover": {
                  backgroundColor: "rgba(99, 102, 241, 0.1)",
                  color: "#6366f1",
                },
              }}
            >
              <Close />
            </IconButton>
          </DialogTitle>

          <Typography
            variant="body2"
            sx={{
              textAlign: "center",
              color: "#64748b",
              padding: { xs: "0 20px 15px", sm: "0 32px 24px" },
              fontSize: "0.9rem",
            }}
          >
            Sign in to continue to ExpenseTracker
          </Typography>

          <DialogContent sx={{ padding: { xs: "0 20px", sm: "0 32px" } }}>
            <Box
              component="form"
              onSubmit={handleLogin}
              display="flex"
              flexDirection="column"
              gap={2}
            >
              {errors.general && (
                <Alert
                  severity="error"
                  sx={{
                    marginBottom: 1,
                    borderRadius: "12px",
                  }}
                >
                  {errors.general}
                </Alert>
              )}

              <TextField

                label="Email"
                type="email"
                fullWidth
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                sx={{
                  "& .MuiOutlinedInput-root": {
                    borderRadius: "12px",
                    backgroundColor: "white",
                    boxShadow: "0 1px 3px rgba(0, 0, 0, 0.05)",
                    "&.Mui-focused fieldset": {
                      borderColor: "#6366f1",
                      boxShadow: "0 0 0 4px rgba(99, 102, 241, 0.1)",
                    },
                  },
                  marginTop:"10px"
                }}
              />

              <TextField
                label="Password"
                type={showPassword ? "text" : "password"}
                fullWidth
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                InputProps={{
                  endAdornment: (
                    <InputAdornment position="end">
                      <IconButton
                        onClick={handleClickShowPassword}
                        edge="end"
                        sx={{ color: "#64748b" }}
                      >
                        {showPassword ? <VisibilityOff /> : <Visibility />}
                      </IconButton>
                    </InputAdornment>
                  ),
                }}
                sx={{
                  "& .MuiOutlinedInput-root": {
                    borderRadius: "12px",
                    backgroundColor: "white",
                    boxShadow: "0 1px 3px rgba(0, 0, 0, 0.05)",
                    "&.Mui-focused fieldset": {
                      borderColor: "#6366f1",
                      boxShadow: "0 0 0 4px rgba(99, 102, 241, 0.1)",
                    },
                  },
                }}
              />

              <Box  display="flex" marginBottom="10px" justifyContent="space-between" alignItems="center">
                <FormControlLabel
                  control={
                    <Checkbox
                      checked={rememberMe}
                      onChange={(e) => setRememberMe(e.target.checked)}
                      sx={{
                        color: "#6366f1",
                        "&.Mui-checked": {
                          color: "#6366f1",
                        },
                      }}
                    />
                  }
                  label="Remember me"
                  sx={{ color: "#64748b", fontSize: "0.9rem" }}
                />

                <Typography
                  variant="body2"
                  onClick={() => setForgotPasswordStep(1)}
                  sx={{
                    cursor: "pointer",
                    color: "#6366f1",
                    fontWeight: "600",
                    "&:hover": {
                      textDecoration: "underline",
                    },
                  }}
                >
                  Forgot Password?
                </Typography>
              </Box>
            </Box>
          </DialogContent>

          <DialogActions
            sx={{
              display: "flex",
              flexDirection: "column",
              gap: 1,
              padding: { xs: "0 20px 20px", sm: "0 32px 32px" },
            }}
          >
            <Button
              type="submit"
              variant="contained"
              fullWidth
              onClick={handleLogin}
              disabled={isLoading}
              sx={{
                borderRadius: "12px",
                padding: "12px 16px",
                background: "linear-gradient(135deg, #7e22ce 0%, #6366f1 100%)",
                fontWeight: "600",
                textTransform: "none",
              }}
            >
              {isLoading ? (
                <CircularProgress size={24} sx={{ color: "white" }} />
              ) : (
                "Sign In"
              )}
            </Button>

            <Box display="flex" justifyContent="center" alignItems="center" gap={1}>
              <Typography variant="body2" sx={{ color: "#64748b" }}>
                Don't have an account?
              </Typography>
              <Button
                variant="text"
                onClick={() => setDialogType('signup')}
                sx={{
                  color: "#6366f1",
                  fontWeight: "600",
                  textTransform: "none",
                }}
              >
                Sign Up
              </Button>
            </Box>
          </DialogActions>
        </>
      ) : (
        <>
          <DialogTitle
            sx={{
              textAlign: "center",
              fontWeight: "800",
              fontSize: { xs: "1.5rem", sm: "1.8rem" },
              padding: { xs: "20px 20px 5px", sm: "32px 32px 8px" },
              position: "relative",
              background: "linear-gradient(135deg, #7e22ce 0%, #3b82f6 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            Create Account
            <IconButton
              onClick={handleClose}
              sx={{
                position: "absolute",
                right: 16,
                top: 16,
                color: "#64748b",
                "&:hover": {
                  backgroundColor: "rgba(99, 102, 241, 0.1)",
                  color: "#6366f1",
                },
              }}
            >
              <Close />
            </IconButton>
          </DialogTitle>

          <Typography
            variant="body2"
            sx={{
              textAlign: "center",
              color: "#64748b",
              padding: { xs: "0 20px 15px", sm: "0 32px 24px" },
              fontSize: "0.9rem",
            }}
          >
            Sign up to start using ExpenseTracker
          </Typography>

          <DialogContent sx={{ padding: { xs: "0 20px", sm: "0 32px" } }}>
            <Box
              component="form"
              onSubmit={handleSignup}
              display="flex"
              flexDirection="column"
              gap={3}
              marginTop={"10px"}
              marginBottom={"15px"}

            >
              {errors.general && (
                <Alert
                  severity="error"
                  sx={{
                    marginBottom: 1,
                    borderRadius: "12px",
                  }}
                >
                  {errors.general}
                </Alert>
              )}

              <TextField
                label="Full Name"
                type="text"
                fullWidth
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                sx={{
                  "& .MuiOutlinedInput-root": {
                    borderRadius: "12px",
                    backgroundColor: "white",
                    boxShadow: "0 1px 3px rgba(0, 0, 0, 0.05)",
                    "&.Mui-focused fieldset": {
                      borderColor: "#6366f1",
                      boxShadow: "0 0 0 4px rgba(99, 102, 241, 0.1)",
                    },
                  },
                }}
              />

              <TextField
                label="Email"
                type="email"
                fullWidth
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                sx={{
                  "& .MuiOutlinedInput-root": {
                    borderRadius: "12px",
                    backgroundColor: "white",
                    boxShadow: "0 1px 3px rgba(0, 0, 0, 0.05)",
                    "&.Mui-focused fieldset": {
                      borderColor: "#6366f1",
                      boxShadow: "0 0 0 4px rgba(99, 102, 241, 0.1)",
                    },
                  },
                }}
              />

              <TextField
                label="Password"
                type={showPassword ? "text" : "password"}
                fullWidth
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                InputProps={{
                  endAdornment: (
                    <InputAdornment position="end">
                      <IconButton
                        onClick={handleClickShowPassword}
                        edge="end"
                        sx={{ color: "#64748b" }}
                      >
                        {showPassword ? <VisibilityOff /> : <Visibility />}
                      </IconButton>
                    </InputAdornment>
                  ),
                }}
                sx={{
                  "& .MuiOutlinedInput-root": {
                    borderRadius: "12px",
                    backgroundColor: "white",
                    boxShadow: "0 1px 3px rgba(0, 0, 0, 0.05)",
                    "&.Mui-focused fieldset": {
                      borderColor: "#6366f1",
                      boxShadow: "0 0 0 4px rgba(99, 102, 241, 0.1)",
                    },
                  },
                }}
              />
            </Box>
          </DialogContent>

          <DialogActions
            sx={{
              display: "flex",
              flexDirection: "column",
              gap: 1,
              padding: { xs: "0 20px 20px", sm: "0 32px 32px" },
            }}
          >
            <Button
              type="submit"
              variant="contained"
              fullWidth
              onClick={handleSignup}
              disabled={isLoading}
              sx={{
                borderRadius: "12px",
                padding: "12px 16px",
                background: "linear-gradient(135deg, #7e22ce 0%, #6366f1 100%)",
                fontWeight: "600",
                textTransform: "none",
              }}
            >
              {isLoading ? (
                <CircularProgress size={24} sx={{ color: "white" }} />
              ) : (
                "Sign Up"
              )}
            </Button>

            <Box display="flex" justifyContent="center" alignItems="center" gap={1}>
              <Typography variant="body2" sx={{ color: "#64748b" }}>
                Already have an account?
              </Typography>
              <Button
                variant="text"
                onClick={() => setDialogType('login')}
                sx={{
                  color: "#6366f1",
                  fontWeight: "600",
                  textTransform: "none",
                }}
              >
                Sign In
              </Button>
            </Box>
          </DialogActions>
        </>
      )}
    </Dialog>
  );
};

export default AuthDialog;