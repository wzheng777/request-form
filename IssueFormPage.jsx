// src/IssueFormPage.jsx

import React from 'react';
import { useState } from 'react';

import Box from '@mui/material/Box';
import InputLabel from '@mui/material/InputLabel';
import MenuItem from '@mui/material/MenuItem';
import FormControl from '@mui/material/FormControl';
import Select from '@mui/material/Select';
import Input from '@mui/material/Input'

import { useForm, SubmitHandler, Controller } from "react-hook-form" // 'useFieldArray' is unused

function IssueFormPage() {
    const [age, setAge] = useState('');

  const handleChange = (event) => {
    setAge(event.target.value);
  };

  // FIX: Added 'control' to the destructuring
  const { register, handleSubmit, control } = useForm();

  const onSubmit = (data) => console.log(data);

  return (
    <h1>Hi</h1>
    // <form onSubmit={handleSubmit(onSubmit)}>
    //   <Controller
    //     name="firstName"
    //     control={control} // Now 'control' is defined and passed correctly
    //     render={({ field }) => <Input {...field} />}
    //   />
    //   {/* The rest of your component */}
    // </form>
    
    // The commented out code remains the same...
  );
}

export default IssueFormPage;
// Note: Ensure there are no extra curly braces at the end of your files