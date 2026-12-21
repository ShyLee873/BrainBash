import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import Score from './Score';

jest.mock('./Sound', () => () => ({
  playSound: jest.fn(),
  stopAllSounds: jest.fn(),
  stopAudio: jest.fn(),
}));

const answerHistory = [
  {
    question: 'Which popular fps franchise got a rts game developed based on its universe?',
    selected: 'Halo',
    correct: 'Halo',
  },
];

test('renders the final score and answer recap', async () => {
  const startQuiz = jest.fn();
  const newQuiz = jest.fn();

  render(
    <Score 
      score={1}
      total={1}
      answerHistory={answerHistory}
      quizSettings={{
        category: '',
        difficulty: 'easy',
        amount: 1,
        mode: 'classic',
      }}
      startQuiz={startQuiz}
      newQuiz={newQuiz}
      muted={false}
    />
  );

  expect(
    screen.getByRole('heading', { name: /quiz complete/i })
  ).toBeInTheDocument();

  expect(screen.getByText('100%')).toBeInTheDocument();
  expect(screen.getByText(/1 out of 1 correct/i)).toBeInTheDocument();

  userEvent.click(
    screen.getByRole('button', { name: /review answers/i})
  );

  expect(screen.getAllByText('Halo')).toHaveLength(2);
});