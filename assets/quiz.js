/**
 * Simple single-question quiz component.
 * Usage: initQuiz('quiz-1', correctIndex, feedbackCorrect, feedbackWrong)
 */
function initQuiz(id, correctIndex, feedbackCorrect, feedbackWrong) {
  const container = document.getElementById(id);
  if (!container) return;

  const buttons = container.querySelectorAll('.quiz-options button');
  const feedback = container.querySelector('.feedback');

  buttons.forEach((btn, index) => {
    btn.addEventListener('click', () => {
      buttons.forEach(b => b.disabled = true);
      const isCorrect = index === correctIndex;

      btn.classList.add(isCorrect ? 'correct' : 'wrong');
      if (!isCorrect) buttons[correctIndex].classList.add('correct');

      feedback.textContent = isCorrect ? feedbackCorrect : feedbackWrong;
      feedback.className = 'feedback show ' + (isCorrect ? 'correct' : 'wrong');
    });
  });
}
