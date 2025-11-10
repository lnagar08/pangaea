import AuthProvider from "./components/admin/provider/authProvider.jsx";
import Routes from "./components/admin/routes";

function App() {
  return (
    <AuthProvider>
      <Routes />
    </AuthProvider>
  );
}

export default App;
