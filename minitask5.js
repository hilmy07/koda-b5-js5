let obj = {
   id: 1,
   username: "hilmy",
   password: "1234",
}

function updatePassword(user, newPassword) {
  // validasi minimal 5 karakter
  if (newPassword.length < 5) {
    console.log("Password harus minimal 5 karakter!");
    return user; // kembalikan object lama
  }

  // buat object baru dengan spread operator
  const updatedUser = { ...user, password: newPassword };

  // tampilkan username dan password
  console.log("Username:", updatedUser.username);
  console.log("Password:", updatedUser.password);

  return updatedUser;
}

obj = updatePassword(obj, "abcde");

