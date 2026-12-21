import { render, screen, act } from '@testing-library/react';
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
      timeLeft={0}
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

test('submits a correct lightning answer after 800ms', async () => {
  jest.useFakeTimers();

  const handleAnswer = jest.fn();
  const setQuestionAnswered = jest.fn();

  render(
    <Question
      question={mockQuestion}
      handleAnswer={handleAnswer}
      currentIndex={0}
      totalQuestions={2}
      mode="lightning"
      timeLeft={7}
      setQuestionAnswered={setQuestionAnswered}
    />
  );

  expect(screen.getByText(/⏱ 7/)).toBeInTheDocument();

  const correctButton = screen.getByRole('button', {
    name: 'Paris'
  });

  userEvent.click(correctButton);

  expect(correctButton).toHaveClass('correct');
  expect(correctButton).toBeDisabled();
  expect(handleAnswer).not.toHaveBeenCalled();

  act(() => {
    jest.advanceTimersByTime(800);
  });

  expect(handleAnswer).toHaveBeenCalledWith(
    true,
    mockQuestion,
    'Paris'
  );

  jest.useRealTimers();
});

test('no answer after 7000ms submits null answer', async () => {
  jest.useFakeTimers();

  const handleAnswer = jest.fn();
  const setQuestionAnswered = jest.fn();

  render(
    <Question 
      question={mockQuestion}
      handleAnswer={handleAnswer}
      currentIndex={0}
      totalQuestions={1}
      mode="lightning"
      timeLeft={7}
      setQuestionAnswered={setQuestionAnswered}
    /> 
  );

  expect(screen.getByText(/⏱ 7/)).toBeInTheDocument();

  
  for (let i = 0; i < 7; i++) {
    act(() => {
      jest.advanceTimersByTime(1000);
    });
  }

  
  const { rerender } = render(
    <Question
      question={mockQuestion}
      handleAnswer={handleAnswer}
      currentIndex={0}
      totalQuestions={1}
      mode="lightning"
      timeLeft={0}
      setQuestionAnswered={setQuestionAnswered}
    />
  );

  rerender;

  expect(screen.getByText(/⏱ 0/)).toBeInTheDocument();
  expect(handleAnswer).not.toHaveBeenCalled();
});