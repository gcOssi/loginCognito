// Global variables
let userPool;
let cognitoUser;
let currentUserEmail;

// Initialize Cognito User Pool
async function initializeCognito() {
    try {
        const response = await fetch('/api/config');
        const config = await response.json();

        const poolData = {
            UserPoolId: config.userPoolId,
            ClientId: config.clientId
        };

        userPool = new AmazonCognitoIdentity.CognitoUserPool(poolData);

        // Check if user is already logged in
        checkCurrentUser();
    } catch (error) {
        showMessage('Failed to initialize Cognito. Please check your configuration.', 'error');
        console.error('Initialization error:', error);
    }
}

// Check if user is already authenticated
function checkCurrentUser() {
    const currentUser = userPool.getCurrentUser();

    if (currentUser) {
        currentUser.getSession((err, session) => {
            if (err) {
                console.error('Session error:', err);
                return;
            }

            if (session.isValid()) {
                currentUser.getUserAttributes((err, attributes) => {
                    if (err) {
                        console.error('Error getting user attributes:', err);
                        return;
                    }

                    const emailAttr = attributes.find(attr => attr.Name === 'email');
                    if (emailAttr) {
                        showUserInfo(emailAttr.Value);
                    }
                });
            }
        });
    }
}

// Switch between login and signup tabs
function switchTab(tab) {
    const loginTab = document.getElementById('login-tab');
    const signupTab = document.getElementById('signup-tab');
    const loginForm = document.getElementById('login-form');
    const signupForm = document.getElementById('signup-form');
    const verificationForm = document.getElementById('verification-form');

    // Hide verification form when switching tabs
    verificationForm.classList.remove('active');

    if (tab === 'login') {
        loginTab.classList.add('active');
        signupTab.classList.remove('active');
        loginForm.classList.add('active');
        signupForm.classList.remove('active');
    } else {
        signupTab.classList.add('active');
        loginTab.classList.remove('active');
        signupForm.classList.add('active');
        loginForm.classList.remove('active');
    }

    hideMessage();
}

// Handle user signup
function handleSignup(event) {
    event.preventDefault();

    const email = document.getElementById('signup-email').value;
    const password = document.getElementById('signup-password').value;
    const name = document.getElementById('signup-name').value;
    const submitBtn = document.getElementById('signup-btn');

    submitBtn.disabled = true;
    submitBtn.innerHTML = 'Creating Account<span class="loading"></span>';

    const attributeList = [
        new AmazonCognitoIdentity.CognitoUserAttribute({
            Name: 'email',
            Value: email
        }),
        new AmazonCognitoIdentity.CognitoUserAttribute({
            Name: 'name',
            Value: name
        })
    ];

    userPool.signUp(email, password, attributeList, null, (err, result) => {
        submitBtn.disabled = false;
        submitBtn.innerHTML = 'Create Account';

        if (err) {
            showMessage(err.message || 'Sign up failed', 'error');
            console.error('Sign up error:', err);
            return;
        }

        cognitoUser = result.user;
        currentUserEmail = email;

        showMessage('Account created! Please check your email for verification code.', 'success');

        // Show verification form
        document.getElementById('signup-form').classList.remove('active');
        document.getElementById('verification-form').classList.add('active');
    });
}

// Handle email verification
function handleVerification(event) {
    event.preventDefault();

    const code = document.getElementById('verification-code').value;
    const submitBtn = document.getElementById('verify-btn');

    if (!cognitoUser) {
        showMessage('No user to verify. Please sign up first.', 'error');
        return;
    }

    submitBtn.disabled = true;
    submitBtn.innerHTML = 'Verifying<span class="loading"></span>';

    cognitoUser.confirmRegistration(code, true, (err, result) => {
        submitBtn.disabled = false;
        submitBtn.innerHTML = 'Verify Email';

        if (err) {
            showMessage(err.message || 'Verification failed', 'error');
            console.error('Verification error:', err);
            return;
        }

        showMessage('Email verified successfully! You can now log in.', 'success');

        // Switch to login tab after successful verification
        setTimeout(() => {
            document.getElementById('verification-form').classList.remove('active');
            switchTab('login');
            document.getElementById('login-email').value = currentUserEmail;
        }, 2000);
    });
}

// Handle user login
function handleLogin(event) {
    event.preventDefault();

    const email = document.getElementById('login-email').value;
    const password = document.getElementById('login-password').value;
    const submitBtn = document.getElementById('login-btn');

    submitBtn.disabled = true;
    submitBtn.innerHTML = 'Signing In<span class="loading"></span>';

    const authenticationData = {
        Username: email,
        Password: password
    };

    const authenticationDetails = new AmazonCognitoIdentity.AuthenticationDetails(authenticationData);

    const userData = {
        Username: email,
        Pool: userPool
    };

    cognitoUser = new AmazonCognitoIdentity.CognitoUser(userData);

    cognitoUser.authenticateUser(authenticationDetails, {
        onSuccess: (result) => {
            submitBtn.disabled = false;
            submitBtn.innerHTML = 'Sign In';

            const accessToken = result.getAccessToken().getJwtToken();
            const idToken = result.getIdToken().getJwtToken();

            console.log('Access Token:', accessToken);
            console.log('ID Token:', idToken);

            showMessage('Login successful!', 'success');
            showUserInfo(email);
        },

        onFailure: (err) => {
            submitBtn.disabled = false;
            submitBtn.innerHTML = 'Sign In';

            showMessage(err.message || 'Login failed', 'error');
            console.error('Login error:', err);
        },

        newPasswordRequired: (userAttributes, requiredAttributes) => {
            submitBtn.disabled = false;
            submitBtn.innerHTML = 'Sign In';

            showMessage('New password required. This feature is not implemented in this demo.', 'info');
            console.log('New password required:', userAttributes);
        }
    });
}

// Handle user logout
function handleLogout() {
    if (cognitoUser) {
        cognitoUser.signOut();
    }

    // Hide user info and show auth forms
    document.getElementById('user-info').classList.remove('show');
    document.getElementById('auth-forms').style.display = 'block';

    // Reset forms
    document.getElementById('login-form').reset();
    document.getElementById('signup-form').reset();

    showMessage('Logged out successfully', 'success');

    setTimeout(() => {
        hideMessage();
    }, 2000);
}

// Show user info after successful login
function showUserInfo(email) {
    document.getElementById('auth-forms').style.display = 'none';
    document.getElementById('user-info').classList.add('show');
    document.getElementById('user-email-display').textContent = email;
    hideMessage();
}

// Show message to user
function showMessage(text, type) {
    const messageEl = document.getElementById('message');
    messageEl.textContent = text;
    messageEl.className = `message ${type} show`;
}

// Hide message
function hideMessage() {
    const messageEl = document.getElementById('message');
    messageEl.classList.remove('show');
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', initializeCognito);
