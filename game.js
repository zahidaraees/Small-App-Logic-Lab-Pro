let score = 0;
let progress = 0;

function addMessage(text, type) {
  const game = document.getElementById("gameWindow");
  const msg = document.createElement("div");
  msg.className = type;
  msg.textContent = text;
  game.appendChild(msg);
  game.scrollTop = game.scrollHeight;
}

function performTask(input, task) {
  if (task === "uppercase") return input.toUpperCase();
  if (task === "reverse") return input.split("").reverse().join("");
  if (task === "count") return "Word count: " + input.split(/\s+/).filter(Boolean).length;
  if (task === "palindrome") {
    const clean = input.toLowerCase().replace(/[^a-z0-9]/g, "");
    return clean === clean.split("").reverse().join("") ? "Yes, it's a palindrome!" : "No, not a palindrome.";
  }
  return input;
}

function useBigApp() {
  const input = document.getElementById("userInput").value.trim();
  const task = document.getElementById("taskSelect").value;
  if (!input) return;
  addMessage("Big App loading unnecessary modules...", "big");
  setTimeout(() => {
    addMessage("Big App result: " + performTask(input, task), "big");
    document.getElementById("status").textContent = "That took longer! Small apps are faster.";
    score += 5;
    progress += 10;
    updateProgress();
  }, 2000);
}

function useSmallApp() {
  const input = document.getElementById("userInput").value.trim();
  const task = document.getElementById("taskSelect").value;
  if (!input) return;
  addMessage("Small App result: " + performTask(input, task), "small");
  document.getElementById("status").textContent = "Instant result! Small apps focus on one task.";
  score += 20;
  progress += 30;
  updateProgress();
}

function updateProgress() {
  document.getElementById("progressBar").style.width = progress + "%";
  if (progress > 100) progress = 100;

  const status = document.getElementById("status");
  if (progress < 40) {
    status.textContent = "Learning stage: Still bloated...";
  } else if (progress < 80) {
    status.textContent = "Improving: Small apps showing efficiency!";
  } else {
    status.textContent = "Mastery: Small apps logic clear!";
  }

  document.getElementById("score").textContent = "Score: " + score;
  updateBadge();
}

function updateBadge() {
  const badge = document.getElementById("badge");
  if (score >= 50 && score < 100) {
    badge.textContent = "Badge: Echo Breaker";
  } else if (score >= 100 && score < 200) {
    badge.textContent = "Badge: Efficiency Master";
  } else if (score >= 200) {
    badge.textContent = "Badge: Logic Guru";
  } else {
    badge.textContent = "Badge: None";
  }
}
