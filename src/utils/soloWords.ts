const EASY_WORDS = [
  "rainbow",
  "candy",
  "colors",
  "apple",
  "banana",
  "orange",
  "purple",
  "yellow",
  "green",
  "blue",
  "pink",
  "happy",
  "smile",
  "sun",
  "moon",
  "star",
  "cloud",
  "flower",
  "music",
  "magic",
]

export function getRandomWord(): string {
  const index = Math.floor(Math.random() * EASY_WORDS.length)
  return EASY_WORDS[index]
}
