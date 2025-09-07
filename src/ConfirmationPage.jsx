import React from 'react';
import { useLocation, Link } from 'react-router-dom';
import {
  Box,
  Typography,
  Paper,
  Alert,
  Button,
  Divider,
  List,
  ListItem,
  ListItemText,
  ListItemIcon,
  Avatar,
  Chip,
} from '@mui/material';
import PersonIcon from '@mui/icons-material/Person';
import EmailIcon from '@mui/icons-material/Email';
import BugReportIcon from '@mui/icons-material/BugReport';
import LightbulbIcon from '@mui/icons-material/Lightbulb';
import HelpOutlineIcon from '@mui/icons-material/HelpOutline';

function ConfirmationPage() {
  const { state } = useLocation();

  if (!state) {
    return (
      <Box
        sx={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          minHeight: '100vh',
          textAlign: 'center',
          p: 2,
        }}
      >
        <Typography variant="h5">No submission data found.</Typography>
        <Typography>Please submit an issue through the form.</Typography>
        <Button component={Link} to="/" variant="contained" sx={{ mt: 2 }}>
          Back to Form
        </Button>
      </Box>
    );
  }

  const { status, submittedData, error } = state;
  const { firstName, email, issueType, tags, steps } = submittedData;

  // Helper to get an icon based on the issue type
  const getIssueTypeIcon = (type) => {
    switch (type) {
      case 'bugReport':
        return <BugReportIcon />;
      case 'feature request':
        return <LightbulbIcon />;
      default:
        return <HelpOutlineIcon />;
    }
  };

  return (
    <Box
      sx={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'flex-start',
        p: { xs: 2, sm: 4 },
        minHeight: '100vh',
        backgroundColor: '#f5f5f5',
      }}
    >
      <Paper elevation={3} sx={{ p: { xs: 2, sm: 4 }, width: '100%', maxWidth: '700px' }}>
        <Typography variant="h4" component="h1" gutterBottom sx={{ textAlign: 'center', fontWeight: 'bold' }}>
          Submission Result
        </Typography>

        {status === 'success' ? (
          <Alert severity="success" sx={{ mb: 3 }}>
            Your issue has been submitted successfully! Thank you for your feedback.
          </Alert>
        ) : (
          <Alert severity="error" sx={{ mb: 3 }}>
            There was an error submitting your issue.
            {error?.data?.message && <Typography variant="body2">Error: {error.data.message}</Typography>}
          </Alert>
        )}

        {/* ## Section 1: Beautified User Details ## */}
        <Typography variant="h6" gutterBottom>
          Details
        </Typography>
        <List dense>
          <ListItem>
            <ListItemIcon><PersonIcon /></ListItemIcon>
            <ListItemText primary="First Name" secondary={firstName} />
          </ListItem>
          <ListItem>
            <ListItemIcon><EmailIcon /></ListItemIcon>
            <ListItemText primary="Email" secondary={email} />
          </ListItem>
          <ListItem>
            <ListItemIcon>{getIssueTypeIcon(issueType)}</ListItemIcon>
            <ListItemText primary="Issue Type" secondary={issueType} />
          </ListItem>
        </List>
        <Divider sx={{ my: 2 }} />

        {/* ## Section 2: Beautified Tags with Chips ## */}
        {tags && tags.length > 0 && (
          <>
            <Typography variant="h6" gutterBottom>
              Tags
            </Typography>
            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
              {tags.map((tag) => (
                <Chip key={tag} label={tag} color="primary" variant="outlined" />
              ))}
            </Box>
            <Divider sx={{ my: 2 }} />
          </>
        )}

        {/* ## Section 3: Beautified Steps with a Numbered List ## */}
        <Typography variant="h6" gutterBottom>
          Steps to Reproduce
        </Typography>
        <List>
          {steps.map((item, index) => (
            <ListItem key={index}>
              <ListItemIcon>
                <Avatar sx={{ width: 28, height: 28, fontSize: '1rem', bgcolor: 'secondary.main' }}>
                  {index + 1}
                </Avatar>
              </ListItemIcon>
              <ListItemText primary={item.step} />
            </ListItem>
          ))}
        </List>

        <Button component={Link} to="/" variant="contained" fullWidth sx={{ mt: 3 }}>
          Submit Another Issue
        </Button>
      </Paper>
    </Box>
  );
}

export default ConfirmationPage;