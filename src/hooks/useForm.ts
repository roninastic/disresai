import { useState, useCallback } from 'react';

interface ValidationRule {
  required?: string;
  pattern?: {
    value: RegExp;
    message: string;
  };
  minLength?: {
    value: number;
    message: string;
  };
  validate?: (value: any) => string | undefined;
}

interface ValidationRules {
  [key: string]: ValidationRule;
}

interface FormState<T> {
  values: T;
  errors: {
    [K in keyof T]?: {
      type: string;
      message: string;
    };
  } & {
    root?: {
      type: string;
      message: string;
    };
  };
  touched: {
    [K in keyof T]?: boolean;
  };
  isSubmitting: boolean;
}

export const useForm = <T extends Record<string, any>>(initialValues: T = {} as T) => {
  const [formState, setFormState] = useState<FormState<T>>({
    values: initialValues,
    errors: {},
    touched: {},
    isSubmitting: false,
  });

  const validateField = (name: keyof T, value: any, rules?: ValidationRule) => {
    if (!rules) return undefined;

    if (rules.required && !value) {
      return {
        type: 'required',
        message: rules.required,
      };
    }

    if (rules.pattern && !rules.pattern.value.test(value)) {
      return {
        type: 'pattern',
        message: rules.pattern.message,
      };
    }

    if (rules.minLength && value.length < rules.minLength.value) {
      return {
        type: 'minLength',
        message: rules.minLength.message,
      };
    }

    if (rules.validate) {
      const message = rules.validate(value);
      if (message) {
        return {
          type: 'validate',
          message,
        };
      }
    }

    return undefined;
  };

  const register = (name: keyof T, rules?: ValidationRule) => ({
    name,
    value: formState.values[name] || '',
    onChange: (e: React.ChangeEvent<HTMLInputElement>) => {
      const value = e.target.value;
      setFormState(prev => ({
        ...prev,
        values: {
          ...prev.values,
          [name]: value,
        },
        touched: {
          ...prev.touched,
          [name]: true,
        },
        errors: {
          ...prev.errors,
          [name]: validateField(name, value, rules),
        },
      }));
    },
  });

  const handleSubmit = (onSubmit: (data: T) => Promise<void>) => async (e: React.FormEvent) => {
    e.preventDefault();
    setFormState(prev => ({ ...prev, isSubmitting: true }));

    try {
      await onSubmit(formState.values);
    } catch (error) {
      setFormState(prev => ({
        ...prev,
        errors: {
          ...prev.errors,
          root: {
            type: 'submit',
            message: error instanceof Error ? error.message : 'Submission failed',
          },
        },
      }));
    } finally {
      setFormState(prev => ({ ...prev, isSubmitting: false }));
    }
  };

  const setError = (name: keyof T | 'root', error: { type: string; message: string }) => {
    setFormState(prev => ({
      ...prev,
      errors: {
        ...prev.errors,
        [name]: error,
      },
    }));
  };

  const reset = useCallback(() => {
    setFormState({
      values: initialValues,
      errors: {},
      touched: {},
      isSubmitting: false,
    });
  }, [initialValues]);

  return {
    register,
    handleSubmit,
    setError,
    reset,
    formState,
  };
};
