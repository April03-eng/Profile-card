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