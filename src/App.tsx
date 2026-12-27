import { RouterProvider } from 'react-router/dom';
import { QuizContextProvider } from './context/QuizContext';
import { router } from './routing/routes';

function App() {
  return (
    <QuizContextProvider>
      <RouterProvider router={router} />
    </QuizContextProvider>
  );
}

export default App;
