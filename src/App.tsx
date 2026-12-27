import { useRoutes } from 'react-router';
import { appRoutes } from './routing/routes';
import { QuizContextProvider } from './context/QuizContext';

function App() {
  const element = useRoutes(appRoutes);
  return <QuizContextProvider>{element}</QuizContextProvider>;
}

export default App;
