import React from 'react';
import {Container, Paper, Typography, TextField, Button, Grid, IconButton, InputAdornment, Alert} from '@mui/material';
import {Visibility, VisibilityOff} from '@mui/icons-material';

function SignupForm({
                        formData,
                        errors,
                        showPassword,
                        showSuccess,
                        handleChange,
                        handleSubmit,
                        togglePassword
                    }) {
    return (
        <Container maxWidth="sm">
            <Paper elevation={3} sx={{
                p: 4,
                borderRadius: 2,
                background: 'linear-gradient(to bottom, #ffffff, #fafafa)'
            }}>
                <Typography variant="h4" align="center" gutterBottom sx={{
                    fontWeight: 'bold',
                    color: 'primary.main',
                    mb: 3
                }}>
                    Create Account
                </Typography>

                {/* Success Message */}
                {showSuccess && (
                    <Alert severity="success" sx={{mb: 3}}>
                        Registration successful! 🎉 Welcome aboard!
                    </Alert>
                )}

                <form onSubmit={handleSubmit}>
                    <Grid container spacing={2}>
                        {/* First Name */}
                        <Grid item xs={12} sm={6}>
                            <TextField
                                fullWidth
                                label="First Name"
                                name="firstName"
                                value={formData.firstName}
                                onChange={handleChange}
                                error={!!errors.firstName}
                                helperText={errors.firstName}
                                margin="dense"
                                size="small"
                            />
                        </Grid>

                        {/* Last Name */}
                        <Grid item xs={12} sm={6}>
                            <TextField
                                fullWidth
                                label="Last Name"
                                name="lastName"
                                value={formData.lastName}
                                onChange={handleChange}
                                error={!!errors.lastName}
                                helperText={errors.lastName}
                                margin="dense"
                                size="small"
                            />
                        </Grid>

                        {/* Email */}
                        <Grid item xs={12}>
                            <TextField
                                fullWidth
                                label="Email"
                                name="email"
                                type="email"
                                value={formData.email}
                                onChange={handleChange}
                                error={!!errors.email}
                                helperText={errors.email}
                                margin="dense"
                                size="small"
                            />
                        </Grid>

                        {/* Password */}
                        <Grid item xs={12}>
                            <TextField
                                fullWidth
                                label="Password"
                                name="password"
                                type={showPassword ? 'text' : 'password'}
                                value={formData.password}
                                onChange={handleChange}
                                error={!!errors.password}
                                helperText={errors.password}
                                margin="dense"
                                size="small"
                                InputProps={{
                                    endAdornment: (
                                        <InputAdornment position="end">
                                            <IconButton
                                                onClick={togglePassword}
                                                edge="end"
                                                size="small"
                                            >
                                                {showPassword ? <VisibilityOff/> : <Visibility/>}
                                            </IconButton>
                                        </InputAdornment>
                                    )
                                }}
                            />
                        </Grid>
                    </Grid>

                    {/* Submit Button */}
                    <Button
                        type="submit"
                        fullWidth
                        variant="contained"
                        sx={{mt: 3, py: 1.5}}
                    >
                        Sign Up
                    </Button>
                </form>
            </Paper>
        </Container>
    );
}

export default SignupForm;