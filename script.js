
document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("registrationForm");

  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();

      let name = document.getElementById("name").value.trim();
      let email = document.getElementById("email").value.trim();
      let contact = document.getElementById("contact").value.trim();
      let gender = document.getElementById("gender").value;
      let password = document.getElementById("password").value;
      let confirmPassword = document.getElementById("confirmPassword").value;
      let errorMsg = document.getElementById("errorMsg");

      let namePattern = /^[A-Za-z ]+$/;
      let emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
      let contactPattern = /^[0-9]{10}$/;
      let passwordPattern = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!#%*?&])[A-Za-z\d@$!#%*?&]{6,}$/;

      if (!name || !email || !contact || !gender || !password || !confirmPassword) {
        errorMsg.textContent = "All fields are required.";
        errorMsg.style.color = "red";
        return;
      }

      if (!namePattern.test(name)) {
        errorMsg.textContent = "Name should contain only letters.";
        errorMsg.style.color = "red";
        return;
      }

      if (!emailPattern.test(email)) {
        errorMsg.textContent = "Invalid email format.";
        errorMsg.style.color = "red";
        return;
      }

      if (!contactPattern.test(contact)) {
        errorMsg.textContent = "Contact must be 10 digits.";
        errorMsg.style.color = "red";
        return;
      }

      if (!passwordPattern.test(password)) {
        errorMsg.textContent =
          "Password must contain at least 6 characters, one uppercase, one lowercase, one number, and one special character.";
        errorMsg.style.color = "red";
        return;
      }

      if (password !== confirmPassword) {
        errorMsg.textContent = "Passwords do not match.";
        errorMsg.style.color = "red";
        return;
      }

      errorMsg.style.color = "green";
      errorMsg.textContent = "Registration Successful!";
      form.reset();
    });
  }

  
  const images = document.querySelectorAll(".carousel img");
  const nextBtn = document.querySelector(".next");
  const prevBtn = document.querySelector(".prev");
  let index = 0;

  function showImage(i) {
    images.forEach((img) => img.classList.remove("active"));
    images[i].classList.add("active");
    updateStars(); 
  }

  if (nextBtn && prevBtn) {
    nextBtn.addEventListener("click", () => {
      index = (index + 1) % images.length;
      showImage(index);
    });

    prevBtn.addEventListener("click", () => {
      index = (index - 1 + images.length) % images.length;
      showImage(index);
    });
  }

  const stars = document.querySelectorAll(".star");
 
  let ratings = new Array(images.length).fill(0);

  if (stars.length > 0) {
    stars.forEach((star) => {
      star.addEventListener("mouseover", () => {
        resetStars();
        for (let i = 0; i < star.dataset.index; i++) {
          stars[i].classList.add("hover");
        }
      });

      star.addEventListener("mouseout", resetStars);

      star.addEventListener("click", () => {
        const selected = parseInt(star.dataset.index);

        
        ratings[index] = ratings[index] === selected ? 0 : selected;
        lockRating();
      });
    });
  }

  function resetStars() {
    stars.forEach((star) => star.classList.remove("hover"));
  }

  function lockRating() {
    stars.forEach((star) => star.classList.remove("selected"));
    for (let i = 0; i < ratings[index]; i++) {
      stars[i].classList.add("selected");
    }
  }

  function updateStars() {
   
    stars.forEach((star) => star.classList.remove("selected"));
    for (let i = 0; i < ratings[index]; i++) {
      stars[i].classList.add("selected");
    }
  }
});
