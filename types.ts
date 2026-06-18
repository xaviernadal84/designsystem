import type { ReactNode } from 'react';

import { IconName } from '@shared/components/atoms/Icon/icons';
import { ButtonProps } from '@shared/components/atoms/Button/types';

export type ModalVariant = 'danger' | 'success' | 'info';

export interface ModalAction {
  label: string;
  onClick?: (event: React.MouseEvent<HTMLButtonElement>) => void;
  variant?: ButtonProps['variant'];
  disabled?: boolean;
  testId?: string;
}

export interface ModalAlert {
  title: string;
  description: ReactNode;
}

export interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  description?: ReactNode;
  variant?: ModalVariant;
  /** Overrides the default icon chosen from `variant`. */
  iconName?: IconName;
  /** Optional highlighted note (e.g. the "Atención" box). */
  alert?: ModalAlert;
  /** Footer buttons, rendered left-to-right. */
  actions?: ModalAction[];
  /** Close when the backdrop is clicked. Defaults to `true`. */
  closeOnOverlayClick?: boolean;
  /** Show the top-right close button. Defaults to `true`. */
  showCloseButton?: boolean;
  testId?: string;
}
