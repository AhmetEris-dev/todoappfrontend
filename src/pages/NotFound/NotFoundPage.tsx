import React from 'react';
import { Button, Typography } from '@mui/material';
import { Link } from 'react-router-dom';

const NotFoundPage: React.FC = () => {
  return (
    <div className="container py-5 text-center">
      <Typography variant="h3" gutterBottom>404</Typography>
      <Typography variant="h6" gutterBottom>Aradığınız sayfa bulunamadı.</Typography>
      <Button component={Link} to="/dashboard" variant="contained" className="mt-3">Ana Sayfa</Button>
    </div>
  );
};

export default NotFoundPage;
