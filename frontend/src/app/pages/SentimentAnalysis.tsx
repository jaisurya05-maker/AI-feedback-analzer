import { useState } from "react";
import { motion } from "motion/react";
import API from "../../api/api";

import {
  Brain,
  Smile,
  Meh,
  Frown,
  Zap,
  AlertCircle
} from "lucide-react";

export default function SentimentAnalysis() {

  const [inputText, setInputText] = useState("");

  const [analyzing, setAnalyzing] = useState(false);

  const [result, setResult] = useState<any>(null);

  const handleAnalyze = async () => {

    try {

      setAnalyzing(true);

      const res = await API.post(
        "/sentiment/analyze",
        {
          text: inputText
        }
      );

      setResult(res.data);

      setAnalyzing(false);

    } catch (error) {

      console.log(error);

      setAnalyzing(false);

      alert("Sentiment analysis failed");

    }

  };

  const getSentimentColor = (sentiment: string) => {

    switch (sentiment) {

      case "positive":
        return "bg-emerald-100 text-emerald-700 border-emerald-200";

      case "neutral":
        return "bg-amber-100 text-amber-700 border-amber-200";

      case "negative":
        return "bg-rose-100 text-rose-700 border-rose-200";

      default:
        return "bg-gray-100 text-gray-700 border-gray-200";

    }

  };

  const getSentimentIcon = (sentiment: string) => {

    switch (sentiment) {

      case "positive":
        return <Smile className="size-5" />;

      case "neutral":
        return <Meh className="size-5" />;

      case "negative":
        return <Frown className="size-5" />;

      default:
        return null;

    }

  };

  return (
    <div className="space-y-6">

      <div>

        <h1 className="text-3xl font-bold text-foreground mb-2">
          Sentiment Analysis
        </h1>

        <p className="text-foreground/60">
          Real-time NLP-based sentiment classification and emotion detection
        </p>

      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white/70 backdrop-blur-xl rounded-2xl p-8 shadow-lg border border-white/40"
      >

        <div className="space-y-6">

          <div>

            <label className="block text-sm font-medium text-foreground mb-2">

              <Brain className="inline size-4 mr-1" />

              Enter Text for Analysis

            </label>

            <textarea
              value={inputText}
              onChange={(e) =>
                setInputText(e.target.value)
              }
              className="w-full px-4 py-3 bg-white/60 backdrop-blur-sm border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all min-h-[120px] resize-none"
              placeholder="Type or paste any text here for sentiment analysis..."
            />

          </div>

          <button
            onClick={handleAnalyze}
            disabled={!inputText || analyzing}
            className="w-full py-4 bg-gradient-to-r from-primary to-teal-600 text-white rounded-xl hover:shadow-lg transition-all font-semibold flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
          >

            {analyzing ? (

              <>
                <div className="size-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                Analyzing...
              </>

            ) : (

              <>
                <Zap className="size-5" />
                Analyze Sentiment
              </>

            )}

          </button>

          {result && (

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-4 pt-6 border-t border-border"
            >

              <div className="flex items-center gap-4">

                <div
                  className={`px-6 py-3 rounded-xl border ${getSentimentColor(
                    result.sentiment
                  )} flex items-center gap-2 font-semibold text-lg`}
                >

                  {getSentimentIcon(result.sentiment)}

                  {result.sentiment
                    .charAt(0)
                    .toUpperCase() +
                    result.sentiment.slice(1)}

                </div>

                <div className="text-sm text-foreground/60">

                  Confidence:{" "}

                  <span className="font-bold text-foreground">
                    {result.confidence}%
                  </span>

                </div>

                <div className="text-sm text-foreground/60">

                  Primary Emotion:{" "}

                  <span className="font-bold text-foreground">
                    {result.emotion}
                  </span>

                </div>

              </div>

              <div>

                <h4 className="text-sm font-medium text-foreground mb-3">
                  Sentiment Breakdown
                </h4>

                <div className="space-y-2">

                  {Object.entries(result.breakdown).map(
                    ([key, value]: [string, any]) => (

                      <div
                        key={key}
                        className="flex items-center gap-3"
                      >

                        <div className="w-24 text-sm text-foreground/70 capitalize">
                          {key}
                        </div>

                        <div className="flex-1 h-2 bg-foreground/10 rounded-full overflow-hidden">

                          <div
                            className={`h-full rounded-full ${
                              key === "positive"
                                ? "bg-emerald-500"
                                : key === "neutral"
                                ? "bg-amber-500"
                                : "bg-rose-500"
                            }`}
                            style={{
                              width: `${value}%`
                            }}
                          />

                        </div>

                        <div className="w-16 text-sm font-medium text-right">
                          {value}%
                        </div>

                      </div>

                    )
                  )}

                </div>

              </div>

            </motion.div>

          )}

        </div>

      </motion.div>

      {result && (

        <>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-white/70 backdrop-blur-xl rounded-2xl p-8 shadow-lg border border-white/40"
          >

            <h3 className="text-xl font-semibold mb-6">
              Sentence-by-Sentence Analysis
            </h3>

            <div className="space-y-3">

              {result.sentences.map(
                (sentence: any, index: number) => (

                  <div
                    key={index}
                    className={`p-4 rounded-xl border ${getSentimentColor(
                      sentence.sentiment
                    )}`}
                  >

                    <div className="flex items-start gap-3">

                      <div className="mt-1">
                        {getSentimentIcon(sentence.sentiment)}
                      </div>

                      <div className="flex-1">

                        <p className="text-foreground mb-2">
                          {sentence.text}
                        </p>

                        <div className="flex items-center gap-4 text-sm">

                          <span className="font-medium capitalize">
                            {sentence.sentiment}
                          </span>

                          <span className="text-foreground/60">

                            Confidence:{" "}

                            {sentence.confidence}%

                          </span>

                        </div>

                      </div>

                    </div>

                  </div>

                )
              )}

            </div>

          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-white/70 backdrop-blur-xl rounded-2xl p-8 shadow-lg border border-white/40"
          >

            <h3 className="text-xl font-semibold mb-6">
              Emotion Detection
            </h3>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">

              {result.emotions.map(
                (emotion: any, index: number) => (

                  <div
                    key={index}
                    className="bg-white/60 rounded-xl p-5 border border-border"
                  >

                    <div className="flex items-center justify-between mb-4">

                      <div
                        className={`size-10 rounded-lg ${emotion.color} flex items-center justify-center`}
                      >

                        <Smile className="size-5 text-white" />

                      </div>

                      <span className="text-2xl font-bold text-primary">
                        {emotion.value}%
                      </span>

                    </div>

                    <h4 className="font-semibold mb-2">
                      {emotion.name}
                    </h4>

                    <div className="h-2 bg-foreground/10 rounded-full overflow-hidden">

                      <div
                        className={emotion.color}
                        style={{
                          width: `${emotion.value}%`,
                          height: "100%"
                        }}
                      />

                    </div>

                  </div>

                )
              )}

            </div>

          </motion.div>

        </>

      )}

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="bg-gradient-to-br from-primary/10 to-teal-50 backdrop-blur-xl rounded-2xl p-6 shadow-lg border border-primary/20"
      >

        <div className="flex items-center gap-2 mb-4">

          <Brain className="size-6 text-primary" />

          <h3 className="text-xl font-semibold">
            AI Model Information
          </h3>

        </div>

        <div className="grid md:grid-cols-3 gap-4">

          <div className="bg-white/80 backdrop-blur-sm rounded-xl p-4">

            <div className="text-sm text-foreground/60 mb-1">
              Model Type
            </div>

            <div className="font-semibold">
              Transformer-based NLP
            </div>

          </div>

          <div className="bg-white/80 backdrop-blur-sm rounded-xl p-4">

            <div className="text-sm text-foreground/60 mb-1">
              Training Data
            </div>

            <div className="font-semibold">
              1.2M Samples
            </div>

          </div>

          <div className="bg-white/80 backdrop-blur-sm rounded-xl p-4">

            <div className="text-sm text-foreground/60 mb-1">
              Accuracy Rate
            </div>

            <div className="font-semibold">
              96.8%
            </div>

          </div>

        </div>

      </motion.div>

    </div>
  );
}