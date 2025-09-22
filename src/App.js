import logo from './logo.svg';
import './App.css';
import Introduction from './Introduction';
import { Fragment } from 'react/jsx-runtime';
import UserProfiles from './UserProfiles';

function App() {
  return (
    <Fragment>
<UserProfiles />

 {/* <Introduction />
<Introduction />
<Introduction />  */}

</Fragment>
  );
}

export default App;

