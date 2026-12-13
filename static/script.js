const emojis = { sadness: "😢", joy: "😄", love: "❤️", anger: "😠", fear: "😨", surprise: "😲" };
const $ = (id) => document.getElementById(id);

$("btn").addEventListener("click", async () => {
  const text = $("text").value.trim();
  if (!text) { $("status").textContent = "Write a sentence first."; return; }

  $("btn").disabled = true;
  $("result").hidden = true;
  $("status").textContent = "Detecting…";
  try {
    const res = await fetch("/predict", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text })
    });
    if (!res.ok) throw new Error(res.status);
    const data = await res.json();

    $("emoji").textContent = emojis[data.predicted_emotion];
    $("emotion").textContent = data.predicted_emotion;
    // "all_probabilites" matches the spelling used in main.py
    $("bars").innerHTML = Object.entries(data.all_probabilites)
      .sort((a, b) => b[1] - a[1])
      .map(([name, p]) => `<div class="row"><span>${name}</span>
        <div class="track"><div class="fill" style="width:${p * 100}%"></div></div>
        <span>${(p * 100).toFixed(1)}%</span></div>`)
      .join("");
    $("result").hidden = false;
    $("status").textContent = "";
  } catch (err) {
    $("status").textContent = "Could not get a result. Wait a minute and try again.";
  } finally {
    $("btn").disabled = false;
  }
});
