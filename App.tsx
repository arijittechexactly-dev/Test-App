import React, { useState } from 'react';
import { 
  KeyboardAvoidingView, 
  Platform, 
  StyleSheet, 
  Alert
} from 'react-native';
import LoginScreen from './src/screens/LoginScreen';
import SignupScreen from './src/screens/SignupScreen';
import HomeScreen from './src/screens/HomeScreen';

// Define prop types for the screen components
type LoginScreenProps = {
  onLogin: (email: string, password: string) => Promise<boolean>;
  onSwitchToSignup: () => void;
  isLoading: boolean;
};

type SignupScreenProps = {
  onSignup: (name: string, email: string, password: string, confirmPassword: string) => Promise<boolean>;
  onSwitchToLogin: () => void;
  isLoading: boolean;
};

type HomeScreenProps = {
  userEmail: string;
  onLogout: () => void;
};

type AuthMode = 'login' | 'signup';

const App = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [name, setName] = useState('');
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [authMode, setAuthMode] = useState<AuthMode>('login');
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleLogin: LoginScreenProps['onLogin'] = async (loginEmail: string, loginPassword: string) => {
    if (!loginEmail || !loginPassword) {
      Alert.alert('Error', 'Please enter both email and password');
      return false;
    }

    setIsLoading(true);
    
    // Simulate API call
    return new Promise<boolean>((resolve) => {
      setTimeout(() => {
        // Default credentials for demo
        const defaultEmail = 'user@example.com';
        const defaultPassword = 'password123';
        
        const success = loginEmail === defaultEmail && loginPassword === defaultPassword;
        if (success) {
          setEmail(loginEmail);
          setIsLoggedIn(true);
          Alert.alert('Success', 'Login successful!');
        } else {
          Alert.alert('Error', 'Invalid email or password');
        }
        setIsLoading(false);
        resolve(success);
      }, 1000);
    });
  };

  const handleSignup: SignupScreenProps['onSignup'] = async (signupName: string, signupEmail: string, signupPassword: string, signupConfirmPassword: string) => {
    if (!signupName || !signupEmail || !signupPassword || !signupConfirmPassword) {
      Alert.alert('Error', 'Please fill in all fields');
      return false;
    }

    if (signupPassword !== signupConfirmPassword) {
      Alert.alert('Error', 'Passwords do not match');
      return false;
    }

    if (signupPassword.length < 6) {
      Alert.alert('Error', 'Password must be at least 6 characters');
      return false;
    }

    setIsLoading(true);
    
    // Simulate API call
    return new Promise<boolean>((resolve) => {
      setTimeout(() => {
        // In a real app, you would send this data to your backend
        console.log('Signup data:', { name: signupName, email: signupEmail, password: signupPassword });
        
        // For demo purposes, log them in
        setName(signupName);
        setEmail(signupEmail);
        setIsLoggedIn(true);
        setIsLoading(false);
        resolve(true);
      }, 1000);
    });
  };

  const toggleAuthMode = () => {
    setAuthMode(prevMode => (prevMode === 'login' ? 'signup' : 'login'));
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setAuthMode('login');
    // Clear sensitive data on logout
    setPassword('');
    setConfirmPassword('');
  };

  return (
    <KeyboardAvoidingView 
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={styles.container}
    >
      {isLoggedIn ? (
        <HomeScreen userEmail={email} onLogout={handleLogout} />
      ) : authMode === 'login' ? (
        <LoginScreen 
          onLogin={handleLogin}
          onSwitchToSignup={toggleAuthMode}
          isLoading={isLoading}
        />
      ) : (
        <SignupScreen 
          onSignup={handleSignup}
          onSwitchToLogin={toggleAuthMode}
          isLoading={isLoading}
        />
      )}
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    fontSize: 15,
  },
  footerLink: {
    color: '#6366f1',
    fontWeight: '600',
    fontSize: 15,
  },
  socialAuth: {
    marginTop: 32,
    alignItems: 'center',
  },
  socialText: {
    color: '#999',
    marginBottom: 16,
    fontSize: 14,
  },
  socialIcons: {
    flexDirection: 'row',
    justifyContent: 'center',
  },
  socialButton: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#f5f5f5',
    justifyContent: 'center',
    alignItems: 'center',
    marginHorizontal: 8,
  },
  welcomeImage: {
    width: '100%',
    height: 250,
    marginBottom: 24,
    overflow: 'hidden' as const,
  },
  userEmail: {
    fontSize: 18,
    color: '#6366f1',
    marginTop: 4,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  welcomeText: {
    fontSize: 24,
    fontWeight: '600',
    color: '#1a1a1a',
    marginBottom: 8,
  },
  logoutButton: {
    backgroundColor: '#FF3B30',
    marginTop: 20,
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
    maxWidth: 200,
    shadowColor: '#FF3B30',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 3,
  },
});

export default App;
