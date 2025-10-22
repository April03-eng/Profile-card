const target = {
  clicked: 0,
  currentFollowers: 100,
  btn: document.querySelector("a.btn"),
  fw: document.querySelector("span.followers"),
};

const follow = () => {
  target.clicked += 1;
  target.btn.innerHTML = 'Following <i class="fas fa-user-times"></i>';

  if (target.clicked % 2 === 0) {
    target.currentFollowers -= 1;
    target.btn.innerHTML = 'Follow <i class="fas fa-user-plus"></i>';
  }
  else {
    target.currentFollowers += 1;
  }

  target.fw.textContent = target.currentFollowers;
  target.btn.classList.toggle("following");
}

//
const timeEl= document.querySelector("[data-test-id='test-usertime']");
timeEl.textContent= `${Date.now()} milliseconds since October 16, 2025`;
setInterval(()=>{
  timeEl.textContent= `${Date.now()} milliseconds since October 16, 2025`;
}, 1000);
timeEl.style.fontSize= "0.8rem";
timeEl.style.color= "grey";

//form validation
const form= document.getElementById("contact-form")
const successMsg= document.getElementById('success-message')

form.addEventListener('submit', (e) => {
  e.preventDefault()
  let isValid= true

  document.querySelectorAll(".error").forEach(el => {
    el.textContent=""
  });
  document.querySelectorAll("input, textarea").forEach(el=>{
    el.classList.remove("valid", "invalid")
  })

  const nameInput= document.getElementById("fullname")
  const name= nameInput.value.trim()
  if(!name || name.length < 3){
    document.querySelector("#name-error").textContent= "Name is required!"
    nameInput.classList.add("invalid")
    isValid= false
  }else{
    nameInput.classList.add("valid")
  }

  const emailInput= document.getElementById("email")
  const email= emailInput.value.trim()
  const emailPatten= /^[^@\s]+@[^@\s+]\.[^@\s]+$/
  if(!email || !emailPatten.test(email)){
    document.querySelector('#email-error').textContent= "Enter a valid email"
    emailInput.classList.add("invalid")
    isValid= false
  }else{
    emailInput.classList.add("valid")
  }

  const subjInput= document.getElementById("subject")
  const subject= subjInput.value.trim()
  if(!subject || subject.length < 3){
    document.querySelector('#subject-error').textContent= "Subject is required"
    subjInput.classList.add("invalid")
    isValid= false
  }else{
    subjInput.classList.add("valid")
  }

  const mssgInput= document.getElementById("message")
  const message= mssgInput.value.trim()
  if(!message || message.length < 10){
    document.querySelector('#message-error').textContent= "Message must be at least 10 characters!"
    mssgInput.classList.add("invalid")
    isValid= false
  }else{
    mssgInput.classList.add("valid")
  }

  if(isValid){
    successMsg.style.display= "block"
    form.reset()
    document.querySelectorAll("input, textarea").forEach(el =>{
      el.classList.remove("valid")
    })
  }
})