const chatForm = document.getElementById('chatForm');
const userInput = document.getElementById('userInput');
const chatWindow = document.getElementById('chatWindow');
const courseSelect = document.getElementById('courseSelect');

function addMessage(text, sender) {
  const msg = document.createElement('div');
  msg.classList.add('message', sender);
  msg.textContent = text;
  chatWindow.appendChild(msg);
  chatWindow.scrollTop = chatWindow.scrollHeight;
}

chatForm.addEventListener('submit', async (e) => {
  e.preventDefault();

  const question = userInput.value.trim();
  if (!question) return;

  addMessage(question, 'user');
  userInput.value = '';

  const thinkingMsg = document.createElement('div');
  thinkingMsg.classList.add('message', 'assistant');
  thinkingMsg.textContent = 'Thinking...';
  chatWindow.appendChild(thinkingMsg);
  chatWindow.scrollTop = chatWindow.scrollHeight;

  try {
    const response = await fetch('/api/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        question: question,
        course: courseSelect.value
      })
    });

    const data = await response.json();
    thinkingMsg.textContent = data.answer;
  } catch (error) {
    thinkingMsg.textContent = 'Something went wrong. Please try again.';
    console.error(error);
  }
});