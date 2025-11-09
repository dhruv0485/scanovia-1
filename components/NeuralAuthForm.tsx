import * as Haptics from 'expo-haptics';
import { Eye, EyeOff } from 'lucide-react-native';
import React, { useRef, useState } from 'react';
import {
  Animated,
  Platform,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';

interface NeuralAuthFormProps {
  type: 'login' | 'register';
  onSuccess: () => void;
}

export function NeuralAuthForm({ type, onSuccess }: NeuralAuthFormProps) {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    password: '',
    confirmPassword: '',
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isLoading, setIsLoading] = useState(false);
  
  const buttonScaleAnim = useRef(new Animated.Value(1)).current;
  const fieldGlowAnims = useRef({
    fullName: new Animated.Value(0),
    email: new Animated.Value(0),
    password: new Animated.Value(0),
    confirmPassword: new Animated.Value(0),
  }).current;

  const validateEmail = (email: string) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const validatePassword = (password: string) => {
    return password.length >= 8 && /[A-Z]/.test(password);
  };

  const handleFieldFocus = (field: keyof typeof fieldGlowAnims) => {
    Animated.timing(fieldGlowAnims[field], {
      toValue: 1,
      duration: 200,
      useNativeDriver: false,
    }).start();
    
    if (Platform.OS !== 'web') {
      Haptics.selectionAsync();
    }
  };

  const handleFieldBlur = (field: keyof typeof fieldGlowAnims) => {
    Animated.timing(fieldGlowAnims[field], {
      toValue: 0,
      duration: 200,
      useNativeDriver: false,
    }).start();
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (type === 'register' && !formData.fullName.trim()) {
      newErrors.fullName = 'Full name is required';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!validateEmail(formData.email)) {
      newErrors.email = 'Please enter a valid email';
    }

    if (!formData.password) {
      newErrors.password = 'Password is required';
    } else if (type === 'register' && !validatePassword(formData.password)) {
      newErrors.password = '8+ characters, 1 uppercase letter required';
    }

    if (type === 'register') {
      if (!formData.confirmPassword) {
        newErrors.confirmPassword = 'Please confirm your password';
      } else if (formData.password !== formData.confirmPassword) {
        newErrors.confirmPassword = 'Passwords do not match';
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async () => {
    if (!validateForm()) {
      if (Platform.OS !== 'web') {
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
      }
      return;
    }

    setIsLoading(true);
    
    // Animate button press
    Animated.sequence([
      Animated.timing(buttonScaleAnim, {
        toValue: 0.95,
        duration: 100,
        useNativeDriver: true,
      }),
      Animated.timing(buttonScaleAnim, {
        toValue: 1,
        duration: 100,
        useNativeDriver: true,
      }),
    ]).start();

    if (Platform.OS !== 'web') {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    }

    // Simulate API call
    setTimeout(() => {
      setIsLoading(false);
      onSuccess();
    }, 1500);
  };

  const togglePasswordVisibility = (field: 'password' | 'confirmPassword') => {
    if (field === 'password') {
      setShowPassword(!showPassword);
    } else {
      setShowConfirmPassword(!showConfirmPassword);
    }
    
    if (Platform.OS !== 'web') {
      Haptics.selectionAsync();
    }
  };

  const renderField = (
    field: keyof typeof formData,
    placeholder: string,
    isPassword = false,
    showPasswordToggle = false
  ) => {
    const hasError = !!errors[field];
    const glowAnim = fieldGlowAnims[field as keyof typeof fieldGlowAnims];
    
    return (
      <View style={styles.fieldContainer}>
        <Animated.View
          style={[
            styles.inputContainer,
            hasError && styles.inputError,
            {
              borderColor: glowAnim.interpolate({
                inputRange: [0, 1],
                outputRange: ['rgba(255, 255, 255, 0.2)', 'rgba(0, 255, 255, 0.6)'],
              }),
              shadowOpacity: glowAnim.interpolate({
                inputRange: [0, 1],
                outputRange: [0, 0.5],
              }),
            },
          ]}
        >
          <TextInput
            style={styles.input}
            placeholder={placeholder}
            placeholderTextColor="rgba(255, 255, 255, 0.5)"
            value={formData[field]}
            onChangeText={(value) => handleInputChange(field, value)}
            onFocus={() => handleFieldFocus(field as keyof typeof fieldGlowAnims)}
            onBlur={() => handleFieldBlur(field as keyof typeof fieldGlowAnims)}
            secureTextEntry={isPassword && (field === 'password' ? !showPassword : !showConfirmPassword)}
            autoCapitalize={field === 'email' ? 'none' : 'words'}
            keyboardType={field === 'email' ? 'email-address' : 'default'}
            autoComplete={field === 'email' ? 'email' : field === 'password' ? 'password' : 'name'}
            testID={`${field}-input`}
          />
          
          {showPasswordToggle && (
            <TouchableOpacity
              style={styles.passwordToggle}
              onPress={() => togglePasswordVisibility(field as 'password' | 'confirmPassword')}
              testID={`${field}-toggle`}
            >
              {(field === 'password' ? showPassword : showConfirmPassword) ? (
                <EyeOff size={20} color="rgba(255, 255, 255, 0.6)" />
              ) : (
                <Eye size={20} color="rgba(255, 255, 255, 0.6)" />
              )}
            </TouchableOpacity>
          )}
        </Animated.View>
        
        {hasError && (
          <Text style={styles.errorText}>{errors[field]}</Text>
        )}
      </View>
    );
  };

  return (
    <View style={styles.container}>
      {type === 'register' && renderField('fullName', 'Full Name')}
      {renderField('email', 'Email Address')}
      {renderField('password', 'Password', true, true)}
      {type === 'register' && renderField('confirmPassword', 'Confirm Password', true, true)}
      
      {type === 'login' && (
        <TouchableOpacity style={styles.forgotPassword}>
          <Text style={styles.forgotPasswordText}>Forgot Password?</Text>
        </TouchableOpacity>
      )}
      
      <Animated.View style={{ transform: [{ scale: buttonScaleAnim }] }}>
        <TouchableOpacity
          style={[
            styles.submitButton,
            isLoading && styles.submitButtonLoading,
          ]}
          onPress={handleSubmit}
          disabled={isLoading}
          testID="submit-button"
        >
          <Text style={styles.submitButtonText}>
            {isLoading 
              ? 'Connecting to Neural Network...' 
              : type === 'login' 
                ? 'Unlock Your Mind' 
                : 'Begin Your Journey'
            }
          </Text>
        </TouchableOpacity>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
  },
  fieldContainer: {
    marginBottom: 20,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
    paddingHorizontal: 16,
    height: 56,
    shadowColor: '#00ffff',
    shadowOffset: { width: 0, height: 0 },
    shadowRadius: 10,
  },
  inputError: {
    borderColor: 'rgba(255, 100, 100, 0.6)',
    shadowColor: '#ff6464',
  },
  input: {
    flex: 1,
    fontSize: 16,
    color: '#ffffff',
    fontWeight: '400' as const,
  },
  passwordToggle: {
    padding: 4,
  },
  errorText: {
    fontSize: 12,
    color: '#ff6464',
    marginTop: 6,
    marginLeft: 4,
    fontWeight: '400' as const,
  },
  forgotPassword: {
    alignSelf: 'flex-end',
    marginBottom: 24,
  },
  forgotPasswordText: {
    fontSize: 14,
    color: 'rgba(0, 255, 255, 0.8)',
    fontWeight: '400' as const,
    textDecorationLine: 'underline',
  },
  submitButton: {
    backgroundColor: 'rgba(0, 255, 255, 0.2)',
    borderRadius: 16,
    paddingVertical: 16,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(0, 255, 255, 0.4)',
    shadowColor: '#00ffff',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.3,
    shadowRadius: 15,
    marginTop: 8,
  },
  submitButtonLoading: {
    opacity: 0.7,
  },
  submitButtonText: {
    fontSize: 16,
    fontWeight: '600' as const,
    color: '#ffffff',
    letterSpacing: 0.5,
    textShadowColor: 'rgba(0, 255, 255, 0.5)',
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 5,
  },
});