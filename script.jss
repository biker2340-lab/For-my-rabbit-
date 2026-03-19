function goTo(screenId) {
  const current = document.querySelector('.screen.active');
  const next = document.getElementById(screenId);

  if (current) {
    current.classList.remove('active');

    setTimeout(() => {
      next.classList.add('active');
    }, 300);
  } else {
    next.classList.add('active');
  }
}

function correctAnswer() {
  document.getElementById('resultText').innerText = "Correct 😍 You know us too well!";
  goTo('result');
}

function wrongAnswer() {
  document.getElementById('resultText').innerText = "Wrong 😜 But I still love you!";
  goTo('result');
}
