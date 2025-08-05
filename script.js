 function submitQuiz() {
    let total = 3;
    let score = 0;

    for (let i = 1; i <= total; i++) {
      const answer = document.querySelector(`input[name="q${i}"]:checked`);
      const feedback = document.getElementById("feedback" + i);

      if (answer) {
        if (answer.value === "correct") {
          score++;
          feedback.textContent = "✅ Correct!";
          feedback.style.color = "green";
        } else {
          feedback.textContent = "❌ Wrong!";
          feedback.style.color = "red";
        }
      } else {
        feedback.textContent = "⚠️ Not Answered!";
        feedback.style.color = "orange";
      }
    }

    document.getElementById("score").innerHTML =
      `🎯 Your Score: ${score} out of ${total}`;
  }