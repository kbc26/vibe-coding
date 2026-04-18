const participantsInput = document.getElementById('participants-input');
const pickWinnerBtn = document.getElementById('pick-winner-btn');
const winnerDiv = document.getElementById('winner');

pickWinnerBtn.addEventListener('click', () => {
  const participants = participantsInput.value.split(',').map(name => name.trim()).filter(name => name !== '');

  if (participants.length > 0) {
    const winner = participants[Math.floor(Math.random() * participants.length)];
    winnerDiv.textContent = `The winner is: ${winner}`;
  } else {
    winnerDiv.textContent = 'Please enter at least one participant.';
  }
});
