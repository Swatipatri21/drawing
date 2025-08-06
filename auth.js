// Handle sign up
function registerUser(email, password) {
  auth.createUserWithEmailAndPassword(email, password)
    .then(cred => {
      return db.collection('users').doc(cred.user.uid).set({
        email: email,
        createdAt: new Date()
      });
    })
    .then(() => alert("User registered successfully"))
    .catch(err => alert(err.message));
}

// Handle login
function loginUser(email, password) {
  auth.signInWithEmailAndPassword(email, password)
    .then(() => {
      window.location.href = "dashboard.html";
    })
    .catch(err => alert("Login failed: " + err.message));
}

// Show all users in console
function showAllUsers() {
  db.collection("users").get().then(snapshot => {
    snapshot.forEach(doc => {
      console.log(doc.data());
    });
  });
}
