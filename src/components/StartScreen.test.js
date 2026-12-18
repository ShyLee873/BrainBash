import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import StartScreen from './StartScreen';

beforeEach(() => {
  global.fetch = jest.fn().mockResolvedValue({
    json: jest.fn().mockResolvedValue({
      trivia_categories: [
        { id: 9, name: 'General Knowledge' },
        { id: 18, name: 'Science: Computers' },
      ],
    }),
  });
});

afterEach(() => {
  jest.clearAllMocks();
});

const onStart = jest.fn();

test('submits the selected quiz settings', async () => {
  const onStart = jest.fn();

  render(<StartScreen onStart={onStart} />);

  await screen.findByRole('option', { name: 'Computers'});

  userEvent.selectOptions(
    screen.getByLabelText(/category/i),
    '18'
  );

  userEvent.selectOptions(
    screen.getByLabelText(/difficulty/i),
    'hard'
  );


  const amountInput = screen.getByLabelText(/number of questions/i);

  userEvent.clear(amountInput);
  userEvent.type(amountInput, '10');

  userEvent.click(
    screen.getByLabelText(/lightning/i),
  );

  userEvent.click(
    screen.getByRole('button', { name: /start quiz/i })
  );

  expect(onStart).toHaveBeenCalledWith({
    category: '18',
    difficulty: 'hard',
    amount: 10,
    mode: 'lightning'
  });
});

test('submits the default quiz settings', async () => {
  const onStart = jest.fn();

  render(<StartScreen onStart={onStart} />);

  await screen.findByRole('option', { name: 'Computers' });

  userEvent.click(
    screen.getByRole('button', { name: /start quiz/i })
  );

  expect(onStart).toHaveBeenCalledWith({
    category: '',
    difficulty: 'easy',
    amount: 5,
    mode: 'classic'
  });
});

test('selects lightning mode', async () => {
  const onStart = jest.fn();

  render(<StartScreen onStart={onStart} />);

  await screen.findByRole('option', { name: 'Computers' });

  userEvent.click(
    screen.getByLabelText(/lightning/i),
  );

  userEvent.click(
    screen.getByRole('button', { name: /start quiz/i })
  );

  expect(onStart).toHaveBeenCalledWith({
    category: '',
    difficulty: 'easy',
    amount: 5,
    mode: 'lightning'
  });
});

test('selects classic mode after switching from lightning', async () => {
  render(<StartScreen onStart={onStart} />);

  await screen.findByRole('option', { name: 'Computers' });

  userEvent.click(
    screen.getByLabelText(/lightning/i),
  );

  userEvent.click(
    screen.getByLabelText(/classic/i),
  );

  userEvent.click(
    screen.getByRole('button', { name: /start quiz/i })
  );

  expect(onStart).toHaveBeenCalledWith({
    category: '',
    difficulty: 'easy',
    amount: 5,
    mode: 'classic'
  });
});