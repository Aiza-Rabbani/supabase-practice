import supabase from "./config.js";

// ---------------- SIGN UP ----------------
const signupForm = document.getElementById('signupForm');
if (signupForm) {
  signupForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    const fullName = document.getElementById('fullName').value.trim();
    const phone = document.getElementById('phoneNumber').value.trim();
    const email = document.getElementById('signupEmail').value.trim();
    const password = document.getElementById('signupPass').value.trim();

    if (!email || !password) {
      Swal.fire('Missing Info', 'Please enter both email and password.', 'warning');
      return;
    }

    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: { Name: fullName, Phone: phone },
      },
    });

    if (error) {
      Swal.fire('Error', error.message, 'error');
    } else {
      Swal.fire('Registered!', 'Account created successfully.', 'success');
      setTimeout(() => (location.href = 'home.html'), 1500);
    }
  });
}

// ---------------- LOGIN ----------------
const signinForm = document.getElementById('signinForm');
if (signinForm) {
  signinForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    const email = document.getElementById('signinEmail').value.trim();
    const password = document.getElementById('signinPass').value.trim();

    if (!email || !password) {
      Swal.fire('Error', 'All fields are required.', 'error');
      return;
    }

    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      Swal.fire('Login Failed', error.message, 'error');
    } else {
      Swal.fire('Login Successful', 'Welcome back!', 'success');
      setTimeout(() => (location.href = 'home.html'), 1500);
    }
  });
}

// ---------------- LOGOUT ----------------
const logoutButton = document.getElementById('logoutBtn');
if (logoutButton) {
  logoutButton.addEventListener('click', async () => {
    const { error } = await supabase.auth.signOut();
    if (!error) {
      Swal.fire('Logged Out', 'You have been logged out.', 'success');
      setTimeout(() => (location.href = 'register.html'), 1000);
    }
  });
}
