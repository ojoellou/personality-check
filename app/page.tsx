"use client";

import { useState, useMemo } from "react";

function shuffleArray<T>(array: T[]): T[] {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

type Personality =
  | "Bold Adventurer"
  | "Sweet Enthusiast"
  | "Social Butterfly"
  | "Health Nut"
  | "Practical Pragmatist"
  | "Indulgent Treat";

interface Option {
  emoji: string;
  text: string;
  personality: Personality;
}

interface Question {
  question: string;
  options: Option[];
}

const questions: Question[] = [
  {
    question: "Pick a character to grab coffee with",
    options: [
      { emoji: "🗡️", text: "Ṣàngó (god of thunder)", personality: "Bold Adventurer" },
      { emoji: "🧁", text: "Jenifa (Funke Akindele)", personality: "Sweet Enthusiast" },
      { emoji: "🎉", text: "Àyìnlá (life of the party)", personality: "Social Butterfly" },
      { emoji: "🧘", text: "Obierika (Things Fall Apart)", personality: "Health Nut" },
      { emoji: "🔧", text: "Chief Daddy", personality: "Practical Pragmatist" },
      { emoji: "🍫", text: "Aṣhàbí (living her best life)", personality: "Indulgent Treat" },
    ],
  },
  {
    question: "It's Saturday morning. You're:",
    options: [
      { emoji: "🪂", text: "Road-tripping to a new state you've never visited", personality: "Bold Adventurer" },
      { emoji: "🎂", text: "Baking chin chin for everyone", personality: "Sweet Enthusiast" },
      { emoji: "🥂", text: "Planning an owambe", personality: "Social Butterfly" },
      { emoji: "🥾", text: "Up at 5am for a morning run at Lekki Conservation Centre", personality: "Health Nut" },
      { emoji: "🛠️", text: "Finally sorting out that generator issue", personality: "Practical Pragmatist" },
      { emoji: "🛁", text: "Full spa day with suya afterwards", personality: "Indulgent Treat" },
    ],
  },
  {
    question: "Pick a superpower",
    options: [
      { emoji: "🔥", text: "Super strength", personality: "Bold Adventurer" },
      { emoji: "💖", text: "Making anyone smile, even in Lagos traffic", personality: "Sweet Enthusiast" },
      { emoji: "🗣️", text: "Reading minds at family meetings", personality: "Social Butterfly" },
      { emoji: "🌿", text: "Healing touch", personality: "Health Nut" },
      { emoji: "⏱️", text: 'Stopping time (no more "I\'m 5 minutes away")', personality: "Practical Pragmatist" },
      { emoji: "✨", text: "Teleporting to any restaurant in the world", personality: "Indulgent Treat" },
    ],
  },
  {
    question: "Pick something to watch tonight",
    options: [
      { emoji: "💥", text: "Gangs of Lagos", personality: "Bold Adventurer" },
      { emoji: "💕", text: "The Wedding Party", personality: "Sweet Enthusiast" },
      { emoji: "😂", text: "BBNaija", personality: "Social Butterfly" },
      { emoji: "🌍", text: "A nature documentary", personality: "Health Nut" },
      { emoji: "🔍", text: "Kemi Adetiba's King of Boys", personality: "Practical Pragmatist" },
      { emoji: "🍿", text: "A cooking vlog (Chef Lola's Kitchen)", personality: "Indulgent Treat" },
    ],
  },
  {
    question: "You're at a buka. You order:",
    options: [
      { emoji: "🌶️", text: "Ofada rice with the EXTRA spicy sauce", personality: "Bold Adventurer" },
      { emoji: "🥞", text: "Puff puff with extra sugar", personality: "Sweet Enthusiast" },
      { emoji: "🍕", text: "A bit of everything so the table can share", personality: "Social Butterfly" },
      { emoji: "🥗", text: "Grilled fish with efo riro, no oil", personality: "Health Nut" },
      { emoji: "🍔", text: "Jollof rice, no drama, just give me food", personality: "Practical Pragmatist" },
      { emoji: "🧀", text: "Pepper soup AND amala AND a malt to wash it down", personality: "Indulgent Treat" },
    ],
  },
  {
    question: "Pick a vacation vibe",
    options: [
      { emoji: "🏔️", text: "Climbing Obudu Cattle Ranch", personality: "Bold Adventurer" },
      { emoji: "🏡", text: "A quiet weekend in Osun-Osogbo Sacred Grove", personality: "Sweet Enthusiast" },
      { emoji: "🏙️", text: "Dubai with the squad", personality: "Social Butterfly" },
      { emoji: "🧘‍♀️", text: "Wellness retreat in Zanzibar", personality: "Health Nut" },
      { emoji: "🗺️", text: "Efficient Lagos-Accra-Nairobi tour, all planned out", personality: "Practical Pragmatist" },
      { emoji: "🏖️", text: "All-inclusive resort in Seychelles, unlimited buffet", personality: "Indulgent Treat" },
    ],
  },
  {
    question: "Your phone is at 5%. You use it to:",
    options: [
      { emoji: "📸", text: "Post a story of something wild you're doing", personality: "Bold Adventurer" },
      { emoji: "💌", text: "Send a sweet voice note to someone you love", personality: "Sweet Enthusiast" },
      { emoji: "📱", text: "Check the group chat on WhatsApp", personality: "Social Butterfly" },
      { emoji: "🧘", text: "Open your meditation app", personality: "Health Nut" },
      { emoji: "📍", text: "Pull up Google Maps before NEPA takes the wifi too", personality: "Practical Pragmatist" },
      { emoji: "🛒", text: "Order jollof rice on Chowdeck", personality: "Indulgent Treat" },
    ],
  },
  {
    question: "Pick a Nollywood villain to face off against",
    options: [
      { emoji: "⚔️", text: "Alhaji Maserati (Living in Bondage)", personality: "Bold Adventurer" },
      { emoji: "😈", text: "Madam Koi-Koi", personality: "Sweet Enthusiast" },
      { emoji: "🎭", text: "Nneka the Pretty Serpent", personality: "Social Butterfly" },
      { emoji: "🧿", text: "Osuofia in London", personality: "Health Nut" },
      { emoji: "🕶️", text: "Billionaire's Club chairman", personality: "Practical Pragmatist" },
      { emoji: "💀", text: "Issakaba warrior chief", personality: "Indulgent Treat" },
    ],
  },
  {
    question: "Your aso ebi color for the next owambe?",
    options: [
      { emoji: "🔴", text: "Red — bold and unforgettable", personality: "Bold Adventurer" },
      { emoji: "🩷", text: "Baby pink — sweet and elegant", personality: "Sweet Enthusiast" },
      { emoji: "💛", text: "Yellow — the life of the party", personality: "Social Butterfly" },
      { emoji: "💚", text: "Green — calm and grounded", personality: "Health Nut" },
      { emoji: "🤎", text: "Brown — classy and practical", personality: "Practical Pragmatist" },
      { emoji: "💜", text: "Purple — rich and luxurious", personality: "Indulgent Treat" },
    ],
  },
  {
    question: "Pick a Nigerian artist to feature on your life soundtrack",
    options: [
      { emoji: "🎤", text: "Burna Boy — outsider energy", personality: "Bold Adventurer" },
      { emoji: "🎵", text: "Simi — sweet melodies", personality: "Sweet Enthusiast" },
      { emoji: "🎶", text: "Davido — we rise by lifting others", personality: "Social Butterfly" },
      { emoji: "🎧", text: "Asa — soulful and mindful", personality: "Health Nut" },
      { emoji: "🎹", text: "Wizkid — effortless and calculated", personality: "Practical Pragmatist" },
      { emoji: "🎷", text: "Tems — luxurious vibes only", personality: "Indulgent Treat" },
    ],
  },
  {
    question: "How do you handle Lagos traffic?",
    options: [
      { emoji: "🏍️", text: "Jump on an okada, life is short", personality: "Bold Adventurer" },
      { emoji: "📞", text: "Call someone you love for a long chat", personality: "Sweet Enthusiast" },
      { emoji: "🎙️", text: "Start a Twitter Space with the homies", personality: "Social Butterfly" },
      { emoji: "🧘‍♂️", text: "Deep breathing and a podcast", personality: "Health Nut" },
      { emoji: "🗺️", text: "Already checked Google Maps and left early", personality: "Practical Pragmatist" },
      { emoji: "🍔", text: "Order food to the car, might as well eat", personality: "Indulgent Treat" },
    ],
  },
  {
    question: "Pick a Nigerian snack for a road trip",
    options: [
      { emoji: "🌶️", text: "Suya with extra pepper", personality: "Bold Adventurer" },
      { emoji: "🍩", text: "Puff puff and zobo", personality: "Sweet Enthusiast" },
      { emoji: "🧺", text: "A cooler full of everything to share", personality: "Social Butterfly" },
      { emoji: "🥜", text: "Roasted groundnuts and garden eggs", personality: "Health Nut" },
      { emoji: "🫓", text: "Gala and La Casera — classic combo", personality: "Practical Pragmatist" },
      { emoji: "🍖", text: "Kilishi, chin chin, AND fan yogo", personality: "Indulgent Treat" },
    ],
  },
  {
    question: "Your ideal Sunday after-church plan?",
    options: [
      { emoji: "🚗", text: "Spontaneous drive to a beach or waterfall", personality: "Bold Adventurer" },
      { emoji: "👨‍👩‍👧‍👦", text: "Cook a big meal for the family", personality: "Sweet Enthusiast" },
      { emoji: "🍽️", text: "Sunday brunch with the gang", personality: "Social Butterfly" },
      { emoji: "🌳", text: "Walk in nature, journal, and rest", personality: "Health Nut" },
      { emoji: "📋", text: "Meal prep and plan the week ahead", personality: "Practical Pragmatist" },
      { emoji: "🛋️", text: "Nollywood marathon with a mountain of small chops", personality: "Indulgent Treat" },
    ],
  },
  {
    question: "Pick a Nigerian proverb that speaks to you",
    options: [
      { emoji: "🦁", text: "\"The lizard that jumped from the iroko tree said he would praise himself if no one else did\"", personality: "Bold Adventurer" },
      { emoji: "🤝", text: "\"A child who washes their hands well eats with elders\"", personality: "Sweet Enthusiast" },
      { emoji: "👥", text: "\"One tree does not make a forest\"", personality: "Social Butterfly" },
      { emoji: "🌱", text: "\"Slowly, slowly, the bird builds its nest\"", personality: "Health Nut" },
      { emoji: "🎯", text: "\"No matter how long the night, the day is sure to come\"", personality: "Practical Pragmatist" },
      { emoji: "🍯", text: "\"The soup that is sweet draws the most hands\"", personality: "Indulgent Treat" },
    ],
  },
  {
    question: "You just won 10 million naira. First move?",
    options: [
      { emoji: "✈️", text: "Book a one-way ticket somewhere wild", personality: "Bold Adventurer" },
      { emoji: "🎁", text: "Surprise your parents with something special", personality: "Sweet Enthusiast" },
      { emoji: "🥳", text: "Throw the biggest party Lagos has ever seen", personality: "Social Butterfly" },
      { emoji: "🏋️", text: "Invest in your health — gym, chef, the works", personality: "Health Nut" },
      { emoji: "💼", text: "Invest it wisely and tell nobody", personality: "Practical Pragmatist" },
      { emoji: "🛍️", text: "Shopping spree + five-star dinner", personality: "Indulgent Treat" },
    ],
  },
];

const personalityResults: Record<
  Personality,
  { coffee: string; tagline: string; emoji: string }
> = {
  "Bold Adventurer": {
    coffee: "Double Espresso",
    tagline: "You live for intensity",
    emoji: "🔥",
  },
  "Sweet Enthusiast": {
    coffee: "Caramel Latte",
    tagline: "Life's too short for bitter",
    emoji: "🧁",
  },
  "Social Butterfly": {
    coffee: "Cappuccino",
    tagline: "Coffee is better with company",
    emoji: "🎉",
  },
  "Health Nut": {
    coffee: "Oat Milk Americano",
    tagline: "Wellness in every sip",
    emoji: "🧘",
  },
  "Practical Pragmatist": {
    coffee: "Large Drip, Whatever's Fresh",
    tagline: "Just make it work",
    emoji: "🔧",
  },
  "Indulgent Treat": {
    coffee: "Mocha with Whip",
    tagline: "Coffee is dessert",
    emoji: "🍫",
  },
};

type Screen = "start" | "quiz" | "result";

function getTopPersonality(answers: Personality[]): Personality {
  const counts: Partial<Record<Personality, number>> = {};
  for (const p of answers) {
    counts[p] = (counts[p] || 0) + 1;
  }
  let maxCount = 0;
  let winner: Personality = answers[0];
  for (const [personality, count] of Object.entries(counts)) {
    if (count > maxCount) {
      maxCount = count;
      winner = personality as Personality;
    }
  }
  return winner;
}

export default function Home() {
  const [screen, setScreen] = useState<Screen>("start");
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<Personality[]>([]);

  const [quizKey, setQuizKey] = useState(0);

  const shuffledQuestions = useMemo(
    () =>
      shuffleArray(questions)
        .slice(0, 7)
        .map((q) => ({ ...q, options: shuffleArray(q.options) })),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [quizKey]
  );

  function handleStart() {
    setScreen("quiz");
    setCurrentQuestion(0);
    setAnswers([]);
    setQuizKey((k) => k + 1);
  }

  function handleAnswer(personality: Personality) {
    const newAnswers = [...answers, personality];
    if (currentQuestion < shuffledQuestions.length - 1) {
      setAnswers(newAnswers);
      setCurrentQuestion(currentQuestion + 1);
    } else {
      setAnswers(newAnswers);
      setScreen("result");
    }
  }

  function handleRestart() {
    setScreen("start");
    setCurrentQuestion(0);
    setAnswers([]);
  }

  // Start Screen
  if (screen === "start") {
    return (
      <div className="flex min-h-screen items-center justify-center px-4">
        <div className="animate-fade-in w-full max-w-lg text-center">
          <div className="gradient-bar mx-auto mb-8 w-24" />
          <h1 className="font-heading mb-4 text-5xl font-bold tracking-tight md:text-6xl">
            What&apos;s Your Coffee Personality?
          </h1>
          <p className="mb-10 text-lg text-zinc-400">
            7 questions. 1 perfect brew. Let&apos;s find yours.
          </p>
          <button
            onClick={handleStart}
            className="glow-button cursor-pointer rounded-full bg-accent px-10 py-4 text-lg font-bold text-black"
          >
            Start Quiz
          </button>
        </div>
      </div>
    );
  }

  // Quiz Screen
  if (screen === "quiz") {
    const q = shuffledQuestions[currentQuestion];
    const progress = ((currentQuestion + 1) / shuffledQuestions.length) * 100;

    return (
      <div className="flex min-h-screen items-center justify-center px-4">
        <div
          key={currentQuestion}
          className="animate-fade-in w-full max-w-2xl"
        >
          {/* Progress */}
          <div className="mb-2 flex items-center justify-between text-sm text-zinc-500">
            <span>
              Question {currentQuestion + 1} of {shuffledQuestions.length}
            </span>
            <span>{Math.round(progress)}%</span>
          </div>
          <div className="progress-bar mb-8 h-2">
            <div
              className="progress-fill"
              style={{ width: `${progress}%` }}
            />
          </div>

          {/* Question */}
          <h2 className="font-heading mb-8 text-3xl font-bold md:text-4xl">
            {q.question}
          </h2>

          {/* Options */}
          <div className="flex flex-col gap-3">
            {q.options.map((option, i) => (
              <button
                key={i}
                onClick={() => handleAnswer(option.personality)}
                className="option-card cursor-pointer rounded-xl border border-zinc-800 bg-card px-5 py-4 text-left"
              >
                <span className="mr-3 text-xl">{option.emoji}</span>
                <span className="text-base">{option.text}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // Result Screen
  const topPersonality = getTopPersonality(answers);
  const result = personalityResults[topPersonality];

  return (
    <div className="flex min-h-screen items-center justify-center px-4">
      <div className="animate-fade-in w-full max-w-lg text-center">
        <div className="gradient-bar mx-auto mb-8 w-24" />
        <div className="mb-4 text-6xl">{result.emoji}</div>
        <h1 className="font-heading mb-2 text-4xl font-bold md:text-5xl">
          You&apos;re a {topPersonality}!
        </h1>
        <p className="mb-6 text-xl text-zinc-400">&ldquo;{result.tagline}&rdquo;</p>
        <div className="mx-auto mb-10 rounded-2xl border border-zinc-800 bg-card px-8 py-6">
          <p className="mb-1 text-sm tracking-widest text-zinc-500 uppercase">
            Your Coffee
          </p>
          <p className="text-2xl font-bold text-accent">{result.coffee}</p>
        </div>
        <button
          onClick={handleRestart}
          className="glow-button cursor-pointer rounded-full bg-accent px-10 py-4 text-lg font-bold text-black"
        >
          Take It Again
        </button>
      </div>
    </div>
  );
}
