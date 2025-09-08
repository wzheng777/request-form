# **React Issue Submission Form 📝**

This project demonstrates a modern React application for submitting issue reports. It showcases a robust frontend stack, including Material-UI for components, React Hook Form for form management, Zod for validation, and React Router for navigation. State management is handled by Redux Toolkit, with RTK Query managing asynchronous API requests to a backend server.

## **Key Features**

* **UI Components**: A clean and responsive design using **Material-UI** \[cite: IssueFormPage.jsx\].  
* **Form Management**: High-performance forms powered by **React Hook Form** \[cite: IssueFormPage.jsx\].  
* **Validation**: Schema-based, type-safe validation with **Zod** \[cite: IssueFormPage.jsx\].  
* **State Management**: Centralized state handled by **Redux Toolkit**, featuring a dedicated slice to track submission status \[cite: IssueReducer.jsx, store.js\].  
* **Data Fetching**: **RTK Query** manages all asynchronous API communication, including caching, loading, and error states \[cite: IssueAPI.jsx\].  
* **Navigation**: Seamless page transitions using **React Router** \[cite: main.jsx\].

## **Getting Started**

### **1\. Installation**

To run the application locally, first clone the repository and install the necessary dependencies.

\# Navigate into your project directory  
```bash
cd request-form
```bash

\# Install dependencies  
```bash
npm install
```bash

### **2\. Running the Application**

Start the Vite development server. The application will be available at http://localhost:5173.
``` bash
npm run dev
``` bash
## **Testing 🧪**

### **Unit & Component Tests**

To run the full suite of unit tests for components and Redux logic, use the following command:

``` bash
npm test
``` bash

### **Live Server Integration Testing**

This project includes a mock Python server to simulate a real backend, allowing you to test the complete end-to-end user flow.

**a. Start the Mock Server**

First, install the Python dependencies and run the server. It will start on http://localhost:5001.

``` bash
pip3 install Flask Flask-Cors  
python3 testServer.py
``` bash

**b. Test Different Scenarios**

Once the server is running, you can trigger different API responses by typing specific keywords into the **First Name** field on the form:

* ✅ **Successful Submission**: Enter any name *except* "delay" or "fail".  
* ⏳ **Delayed Response**: Enter the name **"delay"**. The server will wait 5 seconds before replying, allowing you to test the CircularProgress loading indicator.  
* ❌ **Failed Submission**: Enter the name **"fail"**. The server will return an error, allowing you to test the application's error handling.
