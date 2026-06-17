const fs = require('fs');
let appTsx = fs.readFileSync('src/app/App.tsx', 'utf8');

// Remove unused variables warning
appTsx = appTsx.replace('Phone, ', '');
appTsx = appTsx.replace('Mail, ', '');
appTsx = appTsx.replace('MapPin, ', '');
appTsx = appTsx.replace("import { FORM_SCHEMAS } from './lib/constants';\n", '');

// Remove unused states
appTsx = appTsx.replace('const [activeUpdateForm, setActiveUpdateForm] = useState<string | null>(null);\n', '');
appTsx = appTsx.replace('const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);\n', '');
appTsx = appTsx.replace('const [loginError, setLoginError] = useState(\'\');\n', '');
appTsx = appTsx.replace(/const \[setRefreshKey\].*\n/g, '');

// The handleLogin function and cpf inputs are also unused since the modal is gone
// Wait, the cpfInput and passwordInput might still be there:
appTsx = appTsx.replace('const [cpfInput, setCpfInput] = useState(\'\');\n', '');
appTsx = appTsx.replace('const [passwordInput, setPasswordInput] = useState(\'\');\n', '');

// Remove handleLogin function
const handleLoginStr = `  const handleLogin = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    try {
      if (cpfInput === 'admin' && passwordInput === 'admin') {
        setAdminUser({ name: 'Admin User', cpf: cpfInput });
        setIsLoginModalOpen(false);
        setLoginError('');
        setCpfInput('');
        setPasswordInput('');
      } else {
        setLoginError('Invalid CPF or Password');
      }
    } catch (err) {
      setLoginError('An error occurred during login');
    }
  };`;
  
// Replace anything matching handleLogin (up to closing brace)
appTsx = appTsx.replace(/const handleLogin = async[\s\S]*?};\n/g, '');

// Replace activeUpdateForm setter
appTsx = appTsx.replace(/onClick=\{.*?setActiveUpdateForm.*?\}\s*/g, '');

// Replace Login button click
appTsx = appTsx.replace(/onClick=\{.*?setIsLoginModalOpen.*?\}\s*/g, '');

fs.writeFileSync('src/app/App.tsx', appTsx);
console.log('Cleaned up unused variables');
