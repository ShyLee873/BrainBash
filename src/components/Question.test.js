import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import Question from './Question';

jest.mock('./Sound', () => () => ({
  playSound: jest.fn(),
  stopAllSounds: jest.fn(),
  stopAudio: jest.fn(),
}));

const mockQuestion = {
  question: 'What is the capital of France?',
  correct_answer: 'Paris',
  incorrect_answers: ['London', 'Berlin', 'Madrid'],
};

test('submits a correct answer', async () => {
  const handleAnswer = jest.fn();
  const setQuestionAnswered = jest.fn();

  render(
    <Question
      question={mockQuestion}
      handleAnswer={handleAnswer}
      currentIndex={0}
      totalQuestions={2}
      mode="classic"
      timeLeft={7}
      setQuestionAnswered={setQuestionAnswered}
    />
  );

  const parisButton = await screen.findByRole('button', {
    name: 'Paris'
  });

  userEvent.click(parisButton);

  expect(parisButton).toHaveClass('correct');
  expect(setQuestionAnswered).toHaveBeenCalledWith(true);

  userEvent.click(
    screen.getByRole('button', { name: /next question/i })
  );

  expect(handleAnswer).toHaveBeenCalledWith(
    true,
    mockQuestion,
    'Paris'
  );
});

test('submits an incorrect answer', async () => {
  const handleAnswer = jest.fn();
  const setQuestionAnswered = jest.fn();

  render(
    <Question 
      question={mockQuestion}
      handleAnswer={handleAnswer}
      currentIndex={0}
      totalQuestions={2}
      mode="classic"
      timeLeft={7}
      setQuestionAnswered={setQuestionAnswered}
    />
  );  

  const londonButton = await screen.findByRole('button', {
    name: 'London'
  });

  userEvent.click(londonButton);

  expect(londonButton).toHaveClass('incorrect');

  userEvent.click(
    screen.getByRole('button', { name: /next question/i })
  );

  expect(handleAnswer).toHaveBeenCalledWith(
    false,
    mockQuestion,
    'London'
  );
});

// test('no answer submited during lightning mode causes time end, the question remains null', async () => {
//   const handleAnswer= jest.fn();
//   const setQuestionAnswered = jest.fn();

//   render(
//     <Question 
//       question={mockQuestion}
//       handleAnswer={handleAnswer}
//       currentIndex={0}
//       mode="lightning"
//       timeLeft={1}
//       setQuestionAnswered={null}
//     />
//   );

//   const setWait = await screen.findByRole('button', {
//     name: 'London'
//   });

//   userEvent.hover(setWait);

//   expect()
// });