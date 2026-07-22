const positiveWords = [
  "good",
  "great",
  "excellent",
  "amazing",
  "happy",
  "supportive",
];

const negativeWords = [
  "bad",
  "poor",
  "worst",
  "terrible",
  "slow",
  "angry",
];

const analyzeSentiment = (text) => {
  const lowerText = text.toLowerCase();

  let positive = 0;
  let negative = 0;

  positiveWords.forEach((word) => {
    if (lowerText.includes(word)) positive++;
  });

  negativeWords.forEach((word) => {
    if (lowerText.includes(word)) negative++;
  });

  if (positive > negative) return "positive";
  if (negative > positive) return "negative";

  return "neutral";
};

module.exports = analyzeSentiment;
