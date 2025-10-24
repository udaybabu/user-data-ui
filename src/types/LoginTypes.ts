// types/LoginTypes.ts
export type LoginFormData = {
  username: string;
  password: string;
}

export type LoginErrors = {
  username?: string;
  password?: string;
}

export type LoginProps = {
  onLogin?: (formData: LoginFormData) => void;
  onForgotPassword?: () => void;
}