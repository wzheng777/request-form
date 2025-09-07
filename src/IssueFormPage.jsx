import React from 'react';
import {
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Button,
  Box,
  FormHelperText,
  Chip,
  OutlinedInput,
  TextField,
  CircularProgress,
  Typography,
  IconButton,
  Paper, // 👈 Step 1: Import the Paper component
} from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';
import { useForm, Controller, useFieldArray } from "react-hook-form";
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { useNavigate } from 'react-router-dom';

import { useCreateIssueMutation } from './services/IssueAPI';

function IssueForm() {
  const navigate = useNavigate();
  const [createIssue, { isLoading }] = useCreateIssueMutation();

  const onSubmit = async (data) => {
    try {
      const payload = await createIssue(data).unwrap();
      navigate('/confirmation', {
        state: { status: 'success', submittedData: data, response: payload },
      });
    } catch (err) {
      console.error('Failed to create the issue:', err);
      navigate('/confirmation', {
        state: { status: 'error', submittedData: data, error: err },
      });
    }
  };

  const typeOptions = [
    { label: 'Bug Report', value: 'bugReport' },
    { label: 'Feature Request', value: 'feature request' },
    { label: 'General Inquiry', value: 'generalInquiry' },
  ];

  const tags = ["UI", "Backend", "Performance"];

  const issueFormSchema = z.object({
    firstName: z.string().min(1, 'First name is required'),
    email: z.string().min(1, 'Email is required').email('Must be a valid email'),
    issueType: z.enum(['bugReport', 'feature request', 'generalInquiry']),
    tags: z.array(z.string()),
    steps: z.array(
      z.object({
        step: z.string().min(1, 'Step description cannot be empty'),
      })
    ).min(1, 'Please add at least one step.'),
  });

  const { handleSubmit, control, formState: { errors } } = useForm({
    resolver: zodResolver(issueFormSchema),
    defaultValues: {
      firstName: '',
      email: '',
      issueType: 'bugReport',
      tags: [],
      steps: [{ step: 'Step 1: Open the app' }, { step: 'Step 2: Click the button' }],
    }
  });

  const { fields, append, remove } = useFieldArray({
    control,
    name: 'steps',
    rules: { minLength: 1 }
  });

  return (
    // 👇 Step 2: Add the main container Box with background color and centering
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
      {/* 👇 Step 3: Wrap the form content in a Paper component */}
      <Paper elevation={3} sx={{ p: { xs: 2, sm: 4 }, width: '100%', maxWidth: '700px' }}>
        <Typography variant="h4" component="h1" gutterBottom sx={{ textAlign: 'center', fontWeight: 'bold' }}>
          Submit a New Issue
        </Typography>
        <form onSubmit={handleSubmit(onSubmit)}>
          {/* 👇 Step 4: Remove the fixed width from the form's Box to make it responsive */}
          <Box display="flex" flexDirection="column" gap={3}>
            {/* Form Fields... */}
            <Controller
              name="firstName"
              control={control}
              render={({ field }) => <TextField label="First Name" variant="outlined" {...field}
                error={!!errors.firstName} helperText={errors.firstName?.message} />}
            />
            <Controller
              name="email"
              control={control}
              render={({ field }) => <TextField label="Email Address" variant="outlined" {...field}
                error={!!errors.email} helperText={errors.email?.message} />}
            />
            <Controller
              name="issueType"
              control={control}
              rules={{ required: 'Issue Type is required' }}
              render={({ field, fieldState: { error } }) => (
                <FormControl fullWidth error={!!error}>
                  <InputLabel>Issue Type</InputLabel>
                  <Select label="Issue Type" {...field}>
                    {typeOptions.map((option) => (
                      <MenuItem key={option.value} value={option.value}>
                        {option.label}
                      </MenuItem>
                    ))}
                  </Select>
                  {error && <FormHelperText>{error.message}</FormHelperText>}
                </FormControl>
              )}
            />
            <Controller
              name="tags"
              control={control}
              render={({ field }) => (
                <FormControl fullWidth>
                  <InputLabel>Tags</InputLabel>
                  <Select
                    label="Tags"
                    multiple
                    {...field}
                    input={<OutlinedInput label="Tags" />}
                    renderValue={(selected) => (
                      <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5 }}>
                        {selected.map((value) => <Chip key={value} label={value} />)}
                      </Box>
                    )}
                  >
                    {tags.map((tag) => <MenuItem key={tag} value={tag}>{tag}</MenuItem>)}
                  </Select>
                </FormControl>
              )}
            />
            <Box>
              <Typography variant="h6" gutterBottom>Steps to Reproduce:</Typography>
              <Box display="flex" flexDirection="column" gap={2}>
                {fields.map((field, index) => (
                  <Box key={field.id} display="flex" alignItems="center" gap={1}>
                    <Controller
                      name={`steps.${index}.step`}
                      control={control}
                      render={({ field: controllerField, fieldState: { error } }) => (
                        <TextField
                          {...controllerField}
                          label={`Step #${index + 1}`}
                          variant="outlined"
                          fullWidth
                          error={!!error}
                          helperText={error ? error.message : null}
                        />
                      )}
                    />
                    <IconButton onClick={() => remove(index)} color="error">
                      <DeleteIcon />
                    </IconButton>
                  </Box>
                ))}
              </Box>
              <Button
                type="button"
                onClick={() => append({ step: '' })}
                style={{ marginTop: '10px' }}
              >
                Add Step
              </Button>
              {errors.steps && (
                <Typography color="error" sx={{ mt: 1 }}>
                  {errors.steps.message}
                </Typography>
              )}
            </Box>
            <Button type="submit" variant="contained" color="primary" disabled={isLoading} style={{ marginTop: '20px' }}>
              {isLoading ? <CircularProgress size={24} /> : 'Submit'}
            </Button>
          </Box>
        </form>
      </Paper>
    </Box>
  );
}

export default IssueForm;