# AWS Cognito Login Test Project

A complete test project to learn AWS Cognito authentication with Node.js. This project demonstrates user registration, email verification, login, and logout functionality using AWS Cognito User Pools.

## 🚀 Features

- ✅ User Registration (Sign Up)
- ✅ Email Verification
- ✅ User Login
- ✅ User Logout
- ✅ Session Management
- ✅ Modern, Premium UI with Dark Mode
- ✅ Responsive Design

## 📋 Prerequisites

Before you begin, ensure you have:

- Node.js (v14 or higher) installed
- An AWS account
- AWS CLI configured (optional, but recommended)

## 🛠️ Step-by-Step Setup Guide

### Step 1: Clone or Navigate to the Project

```bash
cd /Users/gonzalocabrerabou/Documents/GitHub/loginCognito
```

### Step 2: Install Dependencies

```bash
npm install
```

### Step 3: Create AWS Cognito User Pool

1. **Log in to AWS Console**
   - Go to [AWS Console](https://console.aws.amazon.com/)
   - Navigate to **Amazon Cognito**

2. **Create a User Pool**
   - Click **"Create user pool"**
   - Choose **"Email"** as the sign-in option
   - Click **"Next"**

3. **Configure Security Requirements**
   - Password policy: Choose your preferred settings (default is fine for testing)
   - Multi-factor authentication: **"No MFA"** (for testing)
   - Click **"Next"**

4. **Configure Sign-up Experience**
   - Self-service sign-up: **Enable**
   - Attribute verification: Select **"Send email message, verify email address"**
   - Required attributes: Select **"name"** and **"email"**
   - Click **"Next"**

5. **Configure Message Delivery**
   - Email provider: **"Send email with Cognito"** (for testing)
   - Click **"Next"**

6. **Integrate Your App**
   - User pool name: `cognito-login-test-pool` (or your preferred name)
   - App client name: `cognito-login-test-client`
   - Client secret: **"Don't generate a client secret"** (important!)
   - Click **"Next"**

7. **Review and Create**
   - Review your settings
   - Click **"Create user pool"**

8. **Get Your Configuration Values**
   - After creation, note down:
     - **User Pool ID** (found on the User Pool overview page)
     - **App Client ID** (found under "App integration" → "App clients")
     - **AWS Region** (e.g., `us-east-1`)

### Step 4: Configure Environment Variables

1. Copy the example environment file:
   ```bash
   cp .env.example .env
   ```

2. Edit the `.env` file with your Cognito details:
   ```env
   AWS_REGION=us-east-1
   COGNITO_USER_POOL_ID=us-east-1_XXXXXXXXX
   COGNITO_CLIENT_ID=your-client-id-here
   PORT=3000
   ```

### Step 5: Start the Server

```bash
npm start
```

Or for development with auto-reload:
```bash
npm run dev
```

### Step 6: Test the Application

1. Open your browser and navigate to: `http://localhost:3000`

2. **Test Sign Up:**
   - Click the "Sign Up" tab
   - Enter your email, password (min 8 characters), and name
   - Click "Create Account"
   - Check your email for the verification code

3. **Test Email Verification:**
   - Enter the 6-digit code from your email
   - Click "Verify Email"

4. **Test Login:**
   - Switch to the "Login" tab
   - Enter your email and password
   - Click "Sign In"

5. **Test Logout:**
   - After successful login, click "Sign Out"

## 📁 Project Structure

```
loginCognito/
├── public/
│   ├── index.html      # Main HTML page
│   ├── styles.css      # Styling with modern design
│   └── app.js          # Frontend JavaScript with Cognito SDK
├── server.js           # Express server
├── package.json        # Dependencies
├── .env.example        # Environment variables template
├── .env                # Your actual environment variables (not in git)
├── .gitignore          # Git ignore file
└── README.md           # This file
```

## 🔑 Key Concepts

### AWS Cognito User Pools
User Pools are user directories that provide sign-up and sign-in options for your app users.

### Authentication Flow
1. **Sign Up**: User creates an account with email and password
2. **Verification**: AWS sends a verification code to the user's email
3. **Confirm**: User enters the code to verify their email
4. **Sign In**: User logs in with verified credentials
5. **Session**: AWS Cognito manages the user session with JWT tokens

### Tokens
After successful login, Cognito provides three tokens:
- **ID Token**: Contains user identity information
- **Access Token**: Used to access AWS resources
- **Refresh Token**: Used to get new tokens when they expire

## 🎨 UI Features

- Modern glassmorphism design
- Dark mode with vibrant gradients
- Smooth animations and transitions
- Responsive layout for all devices
- Loading states and error handling
- Premium visual effects

## 🔧 Troubleshooting

### "User is not confirmed"
- Make sure you've verified your email with the code sent by AWS

### "Incorrect username or password"
- Check that your email is verified
- Ensure you're using the correct password (minimum 8 characters)

### "Invalid verification code"
- Request a new code by signing up again
- Make sure you're entering the 6-digit code correctly

### Configuration errors
- Verify your `.env` file has the correct values
- Make sure the User Pool ID and Client ID are correct
- Check that the AWS region matches your User Pool region

## 📚 Learning Resources

- [AWS Cognito Documentation](https://docs.aws.amazon.com/cognito/)
- [Amazon Cognito Identity SDK for JavaScript](https://github.com/aws-amplify/amplify-js/tree/main/packages/amazon-cognito-identity-js)
- [AWS Cognito User Pool API Reference](https://docs.aws.amazon.com/cognito-user-identity-pools/latest/APIReference/Welcome.html)

## 🎯 Next Steps

After mastering the basics, you can:
- Add password reset functionality
- Implement social sign-in (Google, Facebook, etc.)
- Add multi-factor authentication (MFA)
- Integrate with AWS API Gateway
- Use Cognito groups for authorization
- Implement custom authentication flows

## 📝 License

This is a test project for learning purposes. Feel free to use and modify as needed.
