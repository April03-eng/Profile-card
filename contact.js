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
  if(name=== ""){
    document.querySelector("#name-error").textContent= "Name is required!"
    nameInput.classList.add("invalid")
    isValid= false
  }else if(name.length < 8){
    document.querySelector("#name-error").textContent= "Name must be at least 8 characters!"
    nameInput.classList.add("invalid")
    isValid= false
  }else{
    nameInput.classList.add("valid")
  }

  const emailInput= document.getElementById("email")
  const email= emailInput.value.trim()
  const emailPatten=/^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/
  if(email=== "" ){
    document.querySelector('#email-error').textContent= "Email is required!!"
    emailInput.classList.add("invalid")
    isValid= false
  }else if(!emailPatten.test(email)){
    document.querySelector('#email-error').textContent= "Please enter a valid email address"
    emailInput.classList.add("invalid")
    isValid= false
  }
  else{
    emailInput.classList.add("valid")
  }

  const subjInput= document.getElementById("subject")
  const subject= subjInput.value.trim()
  if(subject===""){
    document.querySelector('#subject-error').textContent= "Subject is required"
    subjInput.classList.add("invalid")
    isValid= false
  }else if(subject.length < 5){
    document.querySelector('#subject-error').textContent= "Subject must be at least 5 characters!"
    subjInput.classList.add("invalid")
    isValid= false
  }else{
    subjInput.classList.add("valid")
  }

  const mssgInput= document.getElementById("message")
  const message= mssgInput.value.trim()
  if(message=== ""){
    document.querySelector('#message-error').textContent= "Message is required!"
    mssgInput.classList.add("invalid")
    isValid= false
  }else if(message.length < 10){
    document.querySelector('#message-error').textContent= "Message must be at least 10 characters!"
    mssgInput.classList.add("invalid")
    isValid= false
  }else{
    mssgInput.classList.add("valid")
  }

  if(isValid){
    successMsg.style.display= "block"
    successMsg.style.border= "2px solid #4caf50"
    successMsg.style.padding= "1rem"
    successMsg.style.marginTop= "1rem"
    successMsg.style.width= "100%"
    successMsg.style.borderRadius= "12px"
    successMsg.style.fontWeight= "400"
    form.reset()
    document.querySelectorAll("input, textarea").forEach(el =>{
    el.classList.remove("valid")
    })
  }
})