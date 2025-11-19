import { ReactNode } from "react";
import {
  ButtonSize,
  ButtonType,
  ButtonVariant,
  InputSize,
  InputVariant,
} from "./enums";
import { IconType } from "react-icons";

export interface ButtonProps {
  type: ButtonType;
  isLoading?: boolean;
  label?: string | ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
  icon?: IconType;
  fullWidth?: boolean;
  onClick?: () => void;
  externalStyles?: string;
}

export interface InputProps {
  label?: string;
  value: string;
  setValue: (value: string) => void;
  id: string;
  type: string;
  placeholder: string;
  variant: InputVariant;
  size: InputSize;
  required?: boolean;
  iconLeft?: ReactNode;
  iconRight?: ReactNode;
  maxLength?: number;
}

export interface ConfirmationModalProps {
  title: string;
  description: string;
  onClick: () => void;
  onCancel: () => void;
}
