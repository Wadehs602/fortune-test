const fortunes = [
  "今天有點小幸運，記得買飲料！",
  "貴人出現，記得好好聊天～",
  "別太焦慮，事情會有轉機。",
  "別人正在偷偷注意你 😏",
  "金錢運不錯，可以考慮投資。",
  "今天適合早睡，靜靜充電。",
  "別和笨蛋爭論，浪費能量。",
  "會有人突然找你聊舊事。",
  "有機會遇到好消息。",
  "注意交通，別滑手機！",
  "朋友可能需要你的幫助。",
  "別想太多，順著走會更好。"
];

function getFortune() {
  const input = document.getElementById("birthday").value;
  const resultDiv = document.getElementById("result");
  const fortuneImage = document.getElementById("fortuneImage");

  if (!input) {
    resultDiv.innerText = "請先輸入生日～";
    fortuneImage.style.display = "none";
    return;
  }

  const seed = new Date(input).getTime();
  const randomIndex = (seed + Math.floor(Math.random() * 1000)) % fortunes.length;

  // 顯示文字
  resultDiv.innerText = fortunes[randomIndex];

  // 顯示圖片
  fortuneImage.src = `images/f${randomIndex + 1}.jpg`;
  fortuneImage.style.display = "block";
}
