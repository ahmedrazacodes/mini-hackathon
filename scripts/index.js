const supabaseUrl = "https://xxufycsjbllcsshutsvf.supabase.co";
const supabaseKey ="eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Inh4dWZ5Y3NqYmxsY3NzaHV0c3ZmIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjA3NjE1NjQsImV4cCI6MjA3NjMzNzU2NH0.VCH-h4Funu75zXUit6a6l11zFKJX3PKHMdGdWo61LEE";
const client = supabase.createClient(supabaseUrl, supabaseKey);


  document.getElementById("show-signup").addEventListener("click", function () {
  document.getElementById("login-form").classList.add("hidden");
  document.getElementById("signup-form").classList.remove("hidden");
});

document.getElementById("show-login").addEventListener("click", function () {
  document.getElementById("signup-form").classList.add("hidden");
  document.getElementById("login-form").classList.remove("hidden");
});



const signupForm = document.getElementById("signup-form");
const signupEmail = document.getElementById("signup-email");
const signupPass = document.getElementById("signup-password");

async function sendSignUpDetailstoDB() {
  const email = signupEmail.value;
  const password = signupPass.value;

    console.log(email)
  console.log(password)

const { data, error } = await client.auth.signUp({
  email,
  password,
})
if(data){
  console.log(data)
  } else{
    console.log("Error found"+error.message)
  }
}

signupForm.addEventListener("submit", (e) => {
  e.preventDefault();
  sendSignUpDetailstoDB();

});

const loginForm = document.getElementById("login-form");
const loginEmail = document.getElementById("login-email");
const loginPass = document.getElementById("login-password");

async function userLogin() {
  const email = loginEmail.value;
  const password = loginPass.value;

  const { data, error } = await client.auth.signInWithPassword({
  email,
  password
}
)
  if(!data){
    alert("user not found")
  }{
    alert("login successfully")
    window.location.href= "dashboard.html"
  }

}

loginForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  userLogin();
});
