function getUsers() {
  var users = localStorage.getItem("users");

  if (users == null) {
    return [];
  }

  return JSON.parse(users);
}

function saveUsers(users) {
  localStorage.setItem("users", JSON.stringify(users));
}

function registerUser() {
  var fullname = document.getElementById("fullname").value.trim();
  var email = document.getElementById("email").value.trim();
  var phone = document.getElementById("phone").value.trim();
  var password = document.getElementById("password").value;
  var confirmPassword = document.getElementById("confirmPassword").value;

  if (fullname == "" || email == "" || phone == "" || password == "" || confirmPassword == "") {
    alert("Vui lòng nhập đầy đủ thông tin!");
    return;
  }

  if (password.length < 6) {
    alert("Mật khẩu phải từ 6 ký tự trở lên!");
    return;
  }

  if (password != confirmPassword) {
    alert("Mật khẩu nhập lại không khớp!");
    return;
  }

  var users = getUsers();

  for (var i = 0; i < users.length; i++) {
    if (users[i].email == email) {
      alert("Email này đã được đăng ký!");
      return;
    }
  }

  var newUser = {
    fullname: fullname,
    email: email,
    phone: phone,
    password: password
  };

  users.push(newUser);
  saveUsers(users);

 	 alert("Đăng ký thành công! Vui lòng đăng nhập.");
	window.location.href = "login.html";
}

function loginUser() {
  var email = document.getElementById("loginEmail").value.trim();
  var password = document.getElementById("loginPassword").value;

  if (email == "" || password == "") {
    alert("Vui lòng nhập email và mật khẩu!");
    return;
  }

  var users = getUsers();
  var foundUser = null;

  for (var i = 0; i < users.length; i++) {
    if (users[i].email == email && users[i].password == password) {
      foundUser = users[i];
      break;
    }
  }

  if (foundUser == null) {
    alert("Email hoặc mật khẩu không đúng!");
    return;
  }

  localStorage.setItem("currentUser", JSON.stringify(foundUser));

  alert("Đăng nhập thành công!");
  window.location.href = "../Home.html";
}

function logoutUser() {
  localStorage.removeItem("currentUser");
  alert("Đã đăng xuất!");
  window.location.href = "Home.html";
}