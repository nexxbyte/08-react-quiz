import { useCallback, useState } from "react";

import QUESTIONS from "../questions.js";
import Question from "./Question.jsx";
import Summary from "./Summary.jsx";

export default function Quiz() {
	const [userAnswers, setUserAnswers] = useState([]);
	const [quizStart, setQuizStart] = useState(false);

	const activeQuestionIndex = userAnswers.length;
	const quizIsComplete = activeQuestionIndex === QUESTIONS.length;

	const handleSelectAnswer = useCallback(function handleSelectAnswer(selectedAnswer) {
		setUserAnswers((prevUserAnswer) => {
			return [...prevUserAnswer, selectedAnswer];
		});
	}, []);

	const handleSkipAnswer = useCallback(() => handleSelectAnswer(null), [handleSelectAnswer]);

	if (quizIsComplete) {
		return <Summary userAnswers={userAnswers} />;
	}

	function handleQuizStart() {
		setQuizStart(true);
	}

	return (
		<section id="quiz">
			{quizStart ? (
				<Question
					key={activeQuestionIndex}
					index={activeQuestionIndex}
					onSelectAnswer={handleSelectAnswer}
					onSkipAnswer={handleSkipAnswer}
				/>
			) : (
				<div id="quiz-start">
					<button onClick={handleQuizStart}>Start Quiz</button>
				</div>
			)}
		</section>
	);
}
