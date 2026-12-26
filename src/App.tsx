import { useRoutes } from 'react-router';
import { appRoutes } from './routing/routes';

function App() {
  const element = useRoutes(appRoutes);
  return element;
}

export default App;
